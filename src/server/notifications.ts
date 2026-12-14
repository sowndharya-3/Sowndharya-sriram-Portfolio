import { createHash } from 'node:crypto';
import nodemailer from 'nodemailer';

export type RequestKind = 'resume' | 'contact';
export type Submission = {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
};
export type MailConfig = {
  host: string;
  port: number;
  user: string;
  password: string;
  from: string;
  to: string;
};
type Envelope = {
  from: { name: string; address: string };
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html?: string;
  messageId: string;
};
type Dependencies = {
  config?: () => MailConfig | null;
  send?: (config: MailConfig, mail: Envelope) => Promise<void>;
  now?: () => number;
  report?: (code: string) => void;
};
const emailPattern =
  /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?)+$/i;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const hash = (value: string) => createHash('sha256').update(value).digest('hex');
const unavailable = 'Requests are temporarily unavailable. Please use the email link below.';

function validEmail(address: string) {
  if (address.length > 180 || !emailPattern.test(address)) return false;
  const [local, domain] = address.split('@');
  return (
    local.length <= 64 &&
    !local.startsWith('.') &&
    !local.endsWith('.') &&
    !local.includes('..') &&
    domain.split('.').every((part) => part.length <= 63)
  );
}

export function isSameOrigin(request: Request): boolean {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return false;
  const origin = request.headers.get('origin');
  if (!origin) return false;
  // Next's internal request URL can use localhost behind its server/proxy.
  // Compare against the HTTP Host and proxy protocol actually used by the browser.
  const internal = new URL(request.url);
  const host = (request.headers.get('host') || internal.host).toLowerCase();
  const protocol =
    request.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() ||
    internal.protocol.slice(0, -1);
  if (!['http', 'https'].includes(protocol)) return false;
  try {
    const expected = new URL(`${protocol}://${host}`);
    return expected.host === host && expected.origin === origin;
  } catch {
    return false;
  }
}

export function mailConfiguration(env: NodeJS.ProcessEnv = process.env): MailConfig | null {
  const host = env.SMTP_HOST?.trim().toLowerCase() || 'smtp.gmail.com';
  const port = Number(env.SMTP_PORT || 465);
  const user = env.SMTP_USER?.trim() || '';
  const from = host === 'smtp.gmail.com' ? user : env.SMTP_FROM?.trim() || user;
  const to = env.NOTIFICATION_EMAIL?.trim() || 'sowndharyasriram3@gmail.com';
  const password =
    host === 'smtp.gmail.com' ? env.SMTP_PASSWORD?.replace(/\s/g, '') : env.SMTP_PASSWORD;
  if (
    !password ||
    ![465, 587].includes(port) ||
    !/^[a-z0-9.-]+$/i.test(host) ||
    ![user, from, to].every(validEmail)
  )
    return null;
  return { host, port, user, password, from, to };
}

export function createMailTransport(config: MailConfig) {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    requireTLS: true,
    auth: { user: config.user, pass: config.password },
    tls: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
    connectionTimeout: 8000,
    greetingTimeout: 5000,
    socketTimeout: 8000,
    dnsTimeout: 5000,
    disableFileAccess: true,
    disableUrlAccess: true,
    logger: false,
    debug: false,
  });
}

export async function sendNotification(config: MailConfig, mail: Envelope) {
  const transport = createMailTransport(config);
  try {
    const receipt = await transport.sendMail(mail);
    const accepted = receipt.accepted;
    if (!accepted.some((address) => address?.toLowerCase() === config.to.toLowerCase())) {
      throw new Error('recipient_rejected');
    }
  } finally {
    transport.close();
  }
}

class InputError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}
async function readBody(request: Request): Promise<Record<string, unknown>> {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('content-type') || '')) {
    throw new InputError('Please submit the form as JSON.', 415);
  }
  const limit = 12_000;
  if (Number(request.headers.get('content-length')) > limit)
    throw new InputError('The request is too large.', 413);
  const reader = request.body?.getReader();
  if (!reader) throw new InputError('Please complete the form.');
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel();
        throw new InputError('The request is too large.', 413);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  let result: unknown;
  try {
    result = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new InputError('Please check the form and try again.');
  }
  if (!result || typeof result !== 'object' || Array.isArray(result))
    throw new InputError('Please complete the form.');
  return result as Record<string, unknown>;
}

export function validateSubmission(value: Record<string, unknown>, kind: RequestKind): Submission {
  const allowed = [
    'name',
    'email',
    'company',
    'message',
    'website',
    ...(kind === 'contact' ? ['subject'] : []),
  ];
  if (Object.keys(value).some((key) => !allowed.includes(key)))
    throw new InputError('The form contains unsupported fields.');
  const field = (key: string, max: number, required = false, multiline = false) => {
    const raw = value[key] ?? '';
    if (
      typeof raw !== 'string' ||
      raw.length > max ||
      /[\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u.test(raw) ||
      (!multiline && /[\u0085\u2028\u2029]/.test(raw)) ||
      (multiline ? /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/ : /[\x00-\x1f\x7f]/).test(raw)
    ) {
      throw new InputError(`Please check the ${key} field.`);
    }
    const text = raw.trim();
    if (required && !text) throw new InputError(`Please enter your ${key}.`);
    return text;
  };
  if (field('website', 200)) throw new InputError('Unable to submit this form.');
  const name = field('name', 100, true);
  const email = field('email', 180, true);
  if (!validEmail(email)) throw new InputError('Please enter a valid email address.');
  const company = field('company', 120);
  const subject = kind === 'contact' ? field('subject', 160, true) : 'Resume request';
  const message = field('message', 1800, kind === 'contact', true);
  if (kind === 'contact' && message.length < 10)
    throw new InputError('Please write a message of at least 10 characters.');
  return { name, email, company, subject, message };
}

function escapeHtml(text: string) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Email clients may strip CSS, fonts and images. Keep all essential content inline.
function enquiryHtml(data: Submission, submitted: string) {
  const recipient = encodeURIComponent(data.email).replace('%40', '@');
  const reply = `mailto:${recipient}?subject=${encodeURIComponent('Re: ' + data.subject)}`;
  const fields = [
    ['Name', data.name],
    ['Email', data.email],
    ['Company', data.company],
    ['Subject', data.subject],
  ]
    .filter(([, value]) => value)
    .map(
      ([label, value]) => `
    <tr><td style="padding:8px 0;border-bottom:1px solid #e1e8f4">
      <div style="font-size:12px;color:#4c5b73">${label}</div>
      <div style="overflow-wrap:anywhere;word-break:break-word">${escapeHtml(value)}</div>
    </td></tr>`,
    )
    .join('');
  return `<!doctype html>
<html lang="en"><head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>New Portfolio Enquiry</title>
</head><body style="margin:0;background:#edf1f8;color:#14213d;font:16px/1.5 Arial,sans-serif">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr><td align="center" style="padding:24px 10px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px;table-layout:fixed;text-align:left;background:#ffffff;border-radius:16px">
        <tr><td style="padding:24px 6%;border-radius:16px 16px 0 0;background:#0a0f1e;color:#f8fafc;border-bottom:3px solid #397bff">
          <div style="color:#bbd6ff;font-size:14px;letter-spacing:1px">Sowndharya S</div>
          <h1 style="margin:10px 0 0;font:normal 30px/1.2 Georgia,serif">New Portfolio Enquiry</h1>
        </td></tr>
        <tr><td style="padding:18px 6% 28px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed;font-size:16px;line-height:1.5;color:#14213d">${fields}</table>
          <h2 style="margin:22px 0 8px;font-size:16px">Message</h2>
          <div style="padding:16px;border-left:3px solid #397bff;background:#f4f7fc;overflow-wrap:anywhere;word-break:break-word">${escapeHtml(data.message).replace(/\r\n?|\n/g, '<br>')}</div>
          <p style="margin:16px 0 20px;color:#4c5b73;font-size:13px">Submitted ${escapeHtml(submitted)}</p>
          <a href="${escapeHtml(reply)}" style="display:inline-block;padding:12px 20px;background:#2457ae;border-radius:8px;color:#fff;font-weight:bold;text-decoration:none">Reply to Enquiry</a>
        </td></tr>
        <tr><td style="border-top:1px solid #e1e8f4;padding:18px 6%;font-size:13px;color:#4c5b73">Sent from your portfolio contact form. You can also reply directly to this email.</td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
}

export function notificationEnvelope(
  config: MailConfig,
  data: Submission,
  kind: RequestKind,
  id: string,
  timestamp = Date.now(),
): Envelope {
  const submitted =
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(timestamp) + ' IST';
  return {
    from: { name: 'Sowndharya Portfolio', address: config.from },
    to: config.to,
    replyTo: data.email,
    subject:
      kind === 'resume'
        ? `Resume request from ${data.name}`
        : `New Portfolio Enquiry — ${data.name}`,
    ...(kind === 'contact' ? { html: enquiryHtml(data, submitted) } : {}),
    text: [
      kind === 'resume' ? 'NEW RESUME REQUEST' : 'NEW PORTFOLIO ENQUIRY',
      '',
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company || 'Not provided'}`,
      ...(kind === 'contact' ? [`Subject: ${data.subject}`] : []),
      '',
      data.message || 'No additional message.',
      '',
      `Submitted: ${submitted}`,
      'Reply to this email to respond to the visitor.',
      `Request reference: ${id}`,
    ].join('\n'),
    messageId: `<portfolio-${hash(`${kind}:${id}`)}@${config.from.split('@')[1]}>`,
  };
}

// These bounded caches are per process. Configure Vercel Firewall for shared
// production rate limits; process caches do not span serverless instances.
export function createRequestHandler(kind: RequestKind, dependencies: Dependencies = {}) {
  const configuration = dependencies.config || mailConfiguration;
  const send = dependencies.send || sendNotification;
  const now = dependencies.now || Date.now;
  const report =
    dependencies.report || ((code: string) => console.error(`[portfolio-notifications] ${code}`));
  const counts = new Map<string, { count: number; until: number }>();
  const attempts = new Map<
    string,
    { fingerprint: string; until: number; result: Promise<boolean> }
  >();
  const reply = (status: number, message: string, extra: Record<string, string> = {}) =>
    Response.json(
      { ok: status === 202, message },
      { status, headers: { 'Cache-Control': 'no-store', ...extra } },
    );

  return async function handle(request: Request): Promise<Response> {
    if (request.method !== 'POST')
      return reply(405, 'Use the form to submit a request.', { Allow: 'POST' });
    if (!isSameOrigin(request)) {
      return reply(403, 'Please submit the form from this website.');
    }
    const id = request.headers.get('idempotency-key') || '';
    if (!uuidPattern.test(id)) return reply(400, 'Please refresh the page and try again.');
    let data: Submission;
    try {
      data = validateSubmission(await readBody(request), kind);
    } catch (error) {
      return reply(
        error instanceof InputError ? error.status : 400,
        error instanceof InputError ? error.message : 'Please check the form and try again.',
      );
    }
    const config = configuration();
    if (!config) {
      report('mail_not_configured');
      return reply(503, unavailable);
    }
    const timestamp = now();
    for (const [key, entry] of attempts) if (entry.until < timestamp) attempts.delete(key);
    for (const [key, entry] of counts) if (entry.until < timestamp) counts.delete(key);
    const fingerprint = hash(JSON.stringify(data));
    const prior = attempts.get(id);
    const success =
      kind === 'resume'
        ? 'Your resume request has been submitted.'
        : 'Your message has been submitted.';
    if (prior) {
      if (prior.fingerprint !== fingerprint)
        return reply(409, 'The form changed. Please try submitting again.');
      return (await prior.result) ? reply(202, success) : reply(503, unavailable);
    }
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
    const limits: Array<[string, number]> = [
      [`ip:${hash(ip)}`, 5],
      [`email:${hash(data.email.toLowerCase())}`, 3],
      ['total', 50],
    ];
    for (const [key, limit] of limits) {
      const entry = counts.get(key);
      if (entry && entry.count >= limit)
        return reply(429, 'Too many requests. Please try again later or email me directly.', {
          'Retry-After': String(Math.ceil((entry.until - timestamp) / 1000)),
        });
    }
    if (counts.size > 2000 || attempts.size >= 1000)
      return reply(429, 'Please try again later.', { 'Retry-After': '900' });
    for (const [key] of limits) {
      const entry = counts.get(key);
      counts.set(key, {
        count: (entry?.count || 0) + 1,
        until: entry?.until || timestamp + 15 * 60_000,
      });
    }
    const result = Promise.resolve()
      .then(() => send(config, notificationEnvelope(config, data, kind, id, timestamp)))
      .then(() => true)
      .catch(() => {
        report('mail_send_failed');
        return false;
      });
    attempts.set(id, { fingerprint, until: timestamp + 24 * 60 * 60_000, result });
    const accepted = await result;
    if (!accepted) attempts.delete(id);
    return accepted ? reply(202, success) : reply(503, unavailable);
  };
}
