import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import nodemailer from 'nodemailer';
import {
  createRequestHandler,
  mailConfiguration,
  notificationEnvelope,
  sendNotification,
  isSameOrigin,
} from '../src/server/notifications.ts';

const config = {
  host: 'smtp.gmail.com',
  port: 465,
  user: 'owner@example.com',
  password: 'test-password',
  from: 'owner@example.com',
  to: 'owner@example.com',
};
const resume = {
  name: 'Test Visitor',
  email: 'visitor@example.com',
  company: 'Example Company',
  message: 'Interested in a frontend role.',
  website: '',
};
const contact = { ...resume, subject: 'A collaboration' };
test('Origin validation respects the request Host behind the Next server and HTTPS proxy', () => {
  const behindProxy = (origin, host = 'portfolio.example') =>
    new Request('http://localhost:3000/api/contact/', {
      headers: { Origin: origin, Host: host, 'X-Forwarded-Proto': 'https' },
    });
  assert.equal(isSameOrigin(behindProxy('https://portfolio.example')), true);
  assert.equal(isSameOrigin(behindProxy('https://foreign.example')), false);
  assert.equal(isSameOrigin(behindProxy('http://portfolio.example')), false);
  assert.equal(isSameOrigin(behindProxy('https://portfolio.example', 'elsewhere.example')), false);
  assert.equal(isSameOrigin(behindProxy('null')), false);
});
function request(body = resume, { id = randomUUID(), headers = {}, method = 'POST' } = {}) {
  return new Request('https://portfolio.example/api/resume-request/', {
    method,
    headers: {
      Origin: 'https://portfolio.example',
      'Content-Type': 'application/json',
      'Idempotency-Key': id,
      ...headers,
    },
    ...(method === 'POST' ? { body: typeof body === 'string' ? body : JSON.stringify(body) } : {}),
  });
}
function setup(kind = 'resume', overrides = {}) {
  const mails = [],
    logs = [];
  const handler = createRequestHandler(kind, {
    config: () => config,
    send: async (settings, mail) => {
      mails.push({ settings, mail });
    },
    report: (code) => logs.push(code),
    ...overrides,
  });
  return { handler, mails, logs };
}
test('Resume notification goes only to the configured owner and replies to the visitor', async () => {
  const { handler, mails } = setup();
  const response = await handler(request());
  assert.equal(response.status, 202);
  assert.equal((await response.json()).ok, true);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(mails.length, 1);
  assert.equal(mails[0].mail.to, config.to);
  assert.equal(mails[0].mail.replyTo, resume.email);
  assert.equal(mails[0].mail.from.address, config.from);
  assert.match(mails[0].mail.text, /NEW RESUME REQUEST/);
  assert.match(mails[0].mail.text, /Test Visitor/);
  assert.match(mails[0].mail.text, /Example Company/);
  assert.equal(mails[0].mail.html, undefined);
  assert.equal(mails[0].mail.attachments, undefined);
});
test('Contact messages include the submitted subject and message', async () => {
  const { handler, mails } = setup('contact');
  assert.equal((await handler(request(contact))).status, 202);
  assert.match(mails[0].mail.subject, /A collaboration/);
  assert.match(mails[0].mail.text, /NEW PORTFOLIO ENQUIRY/);
});
test('Missing mail credentials fail clearly without claiming a notification was sent', async () => {
  const { handler, mails } = setup('resume', { config: () => null });
  const response = await handler(request());
  assert.equal(response.status, 503);
  assert.equal((await response.json()).ok, false);
  assert.equal(mails.length, 0);
});
test('SMTP failures are sanitized and the same attempt can be retried', async () => {
  let calls = 0;
  const { handler, logs } = setup('resume', {
    send: async () => {
      if (++calls === 1) throw new Error('secret-password visitor@example.com');
    },
  });
  const id = randomUUID();
  const failed = await handler(request(resume, { id }));
  assert.equal(failed.status, 503);
  assert.doesNotMatch(await failed.text(), /secret-password|visitor@example.com/);
  assert.deepEqual(logs, ['mail_send_failed']);
  assert.equal((await handler(request(resume, { id }))).status, 202);
  assert.equal(calls, 2);
});
test('Concurrent retries share one send and completed retries are reused within the process', async () => {
  let release,
    started,
    calls = 0;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  const sending = new Promise((resolve) => {
    started = resolve;
  });
  const { handler } = setup('resume', {
    send: async () => {
      calls++;
      started();
      await gate;
    },
  });
  const id = randomUUID();
  const first = handler(request(resume, { id }));
  await sending;
  const second = handler(request(resume, { id }));
  release();
  for (const response of await Promise.all([first, second, handler(request(resume, { id }))]))
    assert.equal(response.status, 202);
  assert.equal(calls, 1);
  assert.equal(
    (await handler(request({ ...resume, name: 'Different person' }, { id }))).status,
    409,
  );
});
test('Basic rate limiting returns Retry-After and expires', async () => {
  let clock = 1000;
  const { handler, mails } = setup('resume', { now: () => clock });
  for (let i = 0; i < 3; i++) assert.equal((await handler(request())).status, 202);
  const limited = await handler(request());
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('retry-after'), '900');
  assert.equal(mails.length, 3);
  clock += 900_001;
  assert.equal((await handler(request())).status, 202);
});
test('Unsupported methods and foreign origins cannot send email', async () => {
  const { handler, mails } = setup();
  assert.equal((await handler(request(undefined, { method: 'GET' }))).status, 405);
  assert.equal(
    (await handler(request(resume, { headers: { Origin: 'https://elsewhere.example' } }))).status,
    403,
  );
  assert.equal((await handler(request(resume, { headers: { Origin: '' } }))).status, 403);
  assert.equal(
    (await handler(request(resume, { headers: { 'Sec-Fetch-Site': 'cross-site' } }))).status,
    403,
  );
  assert.equal(mails.length, 0);
});
test('JSON, request identity and payload size are enforced before sending', async () => {
  const { handler, mails } = setup();
  assert.equal(
    (await handler(request(resume, { headers: { 'Content-Type': 'text/plain' } }))).status,
    415,
  );
  assert.equal((await handler(request('bad-json'))).status, 400);
  assert.equal((await handler(request([]))).status, 400);
  assert.equal((await handler(request(resume, { id: 'invalid-key' }))).status, 400);
  assert.equal(
    (await handler(request(resume, { headers: { 'Content-Length': '12001' } }))).status,
    413,
  );
  assert.equal((await handler(request(' '.repeat(12001)))).status, 413);
  assert.equal(mails.length, 0);
});
test('Streamed payloads are bounded even without Content-Length', async () => {
  const { handler, mails } = setup();
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array(12001));
      controller.close();
    },
  });
  const response = await handler(
    new Request('https://portfolio.example/api/resume-request/', {
      method: 'POST',
      headers: {
        Origin: 'https://portfolio.example',
        'Content-Type': 'application/json',
        'Idempotency-Key': randomUUID(),
      },
      body: stream,
      duplex: 'half',
    }),
  );
  assert.equal(response.status, 413);
  assert.equal(mails.length, 0);
});
test('Recipient overrides, injection, invalid fields and honeypot submissions are rejected', async () => {
  const { handler, mails } = setup();
  for (const invalid of [
    { ...resume, to: 'attacker@example.com' },
    { ...resume, name: '' },
    { ...resume, email: 'bad-address' },
    { ...resume, name: 'Visitor\r\nBcc: attacker@example.com' },
    { ...resume, company: { nested: true } },
    { ...resume, message: 'a'.repeat(1801) },
    { ...resume, website: 'spam.example' },
  ])
    assert.equal((await handler(request(invalid))).status, 400);
  assert.equal(mails.length, 0);
});
test('Contact requires a subject and useful message; optional resume fields can be empty', async () => {
  const { handler } = setup('contact');
  assert.equal((await handler(request({ ...contact, subject: '' }))).status, 400);
  assert.equal((await handler(request({ ...contact, message: 'short' }))).status, 400);
  assert.equal(
    (await setup().handler(request({ name: resume.name, email: resume.email }))).status,
    202,
  );
});
test('SMTP configuration defaults to Gmail TLS and refuses missing or unsafe settings', () => {
  assert.equal(mailConfiguration({}), null);
  const configured = mailConfiguration({
    SMTP_USER: 'owner@example.com',
    SMTP_PASSWORD: 'abcd efgh ijkl mnop',
  });
  assert.equal(configured.host, 'smtp.gmail.com');
  assert.equal(configured.port, 465);
  assert.equal(configured.password, 'abcdefghijklmnop');
  assert.equal(configured.to, 'sowndharyasriram3@gmail.com');
  assert.equal(mailConfiguration({ SMTP_USER: 'bad', SMTP_PASSWORD: 'x' }), null);
  assert.equal(
    mailConfiguration({ SMTP_USER: config.user, SMTP_PASSWORD: 'x', SMTP_PORT: '25' }),
    null,
  );
});
test('SMTP adapter requires TLS, disables external content and verifies recipient acceptance', async () => {
  const original = nodemailer.createTransport;
  let options,
    received,
    closed = 0;
  nodemailer.createTransport = (value) => {
    options = value;
    return {
      sendMail: async (mail) => {
        received = mail;
        return { accepted: [config.to] };
      },
      close() {
        closed++;
      },
    };
  };
  try {
    const mail = notificationEnvelope(
      config,
      { ...resume, subject: 'Resume request' },
      'resume',
      randomUUID(),
    );
    await sendNotification(config, mail);
    assert.equal(received, mail);
    assert.equal(options.secure, true);
    assert.equal(options.requireTLS, true);
    assert.equal(options.tls.rejectUnauthorized, true);
    assert.equal(options.disableFileAccess, true);
    assert.equal(options.disableUrlAccess, true);
    assert.equal(closed, 1);
    nodemailer.createTransport = () => ({
      sendMail: async () => ({ accepted: [] }),
      close() {
        closed++;
      },
    });
    await assert.rejects(sendNotification(config, mail), /recipient_rejected/);
    assert.equal(closed, 2);
  } finally {
    nodemailer.createTransport = original;
  }
});
