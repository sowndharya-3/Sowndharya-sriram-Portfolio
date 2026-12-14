import { test, expect } from '@playwright/test';

test('Resume form validates, prevents duplicate submissions and confirms API acceptance', async ({
  page,
}) => {
  let calls = 0;
  let submitted: Record<string, string> | undefined;
  let key = '';
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route('**/api/resume-request/', async (route) => {
    calls++;
    submitted = route.request().postDataJSON();
    key = route.request().headers()['idempotency-key'];
    await gate;
    await route.fulfill({
      status: 202,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    });
  });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Resume', exact: true })).toHaveCount(1);
  await page.getByRole('button', { name: 'Resume', exact: true }).click();
  const dialog = page.locator('.resume-dialog');
  const submit = dialog.getByRole('button', { name: 'Send resume request' });
  await submit.click();
  expect(calls).toBe(0);
  await dialog.getByLabel('Your name').fill('Hiring Manager');
  await dialog.getByLabel('Email address').fill('recruiter@example.com');
  await dialog.getByLabel('Company').fill('Example Studio');
  await dialog
    .getByLabel('What brings you here?')
    .fill('Please share your resume for a frontend role.');
  await submit.click();
  await expect(dialog.getByRole('button', { name: 'Sending request' })).toBeDisabled();
  await expect.poll(() => calls).toBe(1);
  release();
  await expect(dialog.getByRole('status')).toContainText('Your resume request has been submitted');
  expect(submitted?.name).toBe('Hiring Manager');
  expect(submitted?.email).toBe('recruiter@example.com');
  expect(key).toMatch(/^[0-9a-f-]{36}$/);
  expect(calls).toBe(1);
  await expect(dialog.getByRole('link', { name: 'Download résumé' })).toHaveCount(0);
  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Resume', exact: true })).toBeFocused();
});

test('Failed resume requests retain input and reuse the same request key on retry', async ({
  page,
}) => {
  const keys: string[] = [];
  await page.route('**/api/resume-request/', async (route) => {
    keys.push(route.request().headers()['idempotency-key']);
    await route.fulfill({
      status: keys.length === 1 ? 503 : 202,
      contentType: 'application/json',
      body: JSON.stringify(
        keys.length === 1
          ? {
              ok: false,
              message: 'Requests are temporarily unavailable. Please use the email link below.',
            }
          : { ok: true },
      ),
    });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Resume', exact: true }).click();
  const dialog = page.locator('.resume-dialog');
  await dialog.getByLabel('Your name').fill('Visitor');
  await dialog.getByLabel('Email address').fill('visitor@example.com');
  await dialog.getByRole('button', { name: 'Send resume request' }).click();
  await expect(dialog.getByRole('alert')).toContainText('temporarily unavailable');
  await expect(dialog.getByLabel('Email address')).toHaveValue('visitor@example.com');
  const fallback = dialog.getByRole('link', { name: /in your email app/ });
  const draft = new URL((await fallback.getAttribute('href'))!);
  expect(draft.pathname).toBe('sowndharyasriram3@gmail.com');
  expect(draft.searchParams.get('subject')).toBe('Resume request');
  expect(draft.searchParams.get('body')).toContain('visitor@example.com');
  await dialog.getByRole('button', { name: 'Send resume request' }).click();
  await expect(dialog.getByRole('status')).toContainText('submitted');
  expect(keys[0]).toBe(keys[1]);
});

test('Network and rate-limit failures stay recoverable in the contact form', async ({ page }) => {
  let calls = 0;
  await page.route('**/api/contact/', async (route) => {
    if (++calls === 1) return route.abort('failed');
    await route.fulfill({
      status: 429,
      contentType: 'application/json',
      body: JSON.stringify({
        ok: false,
        message: 'Too many requests. Please try again later or email me directly.',
      }),
    });
  });
  await page.goto('/');
  const form = page.locator('#contact form');
  await form.getByLabel('Your name').fill('Visitor');
  await form.getByLabel('Email address').fill('visitor@example.com');
  await form.getByLabel('What’s on your mind?').fill('A new project');
  await form.getByLabel('Your message').fill('I would like to discuss an upcoming project.');
  await form.getByRole('button', { name: 'Send Message' }).click();
  await expect(form.getByRole('alert')).toContainText('could not confirm');
  await expect(form.getByLabel('Your message')).toHaveValue(
    'I would like to discuss an upcoming project.',
  );
  await form.getByLabel('What’s on your mind?').fill('Design & development');
  const fallback = form.getByRole('link', { name: /in your email app/ });
  const draft = new URL((await fallback.getAttribute('href'))!);
  expect(draft.searchParams.get('subject')).toBe('Design & development');
  expect(draft.searchParams.get('body')).toContain('upcoming project');
  await form.getByRole('button', { name: 'Send Message' }).click();
  await expect(form.getByRole('alert')).toContainText('Too many requests');
});

test('Contact waits for confirmed acceptance and prevents concurrent submissions', async ({
  page,
}) => {
  let complete!: () => void;
  const pending = new Promise<void>((resolve) => {
    complete = resolve;
  });
  let calls = 0;
  await page.route('**/api/contact/', async (route) => {
    calls++;
    await pending;
    await route.fulfill({ status: calls === 1 ? 200 : 202, json: { ok: true } });
  });
  await page.goto('/#contact');
  const form = page.locator('#contact form');
  await form.getByLabel('Your name').fill('Visitor');
  await form.getByLabel('Email address').fill('visitor@example.com');
  await form.getByLabel('What’s on your mind?').fill('A new project');
  await form.getByLabel('Your message').fill('Please let me know about your availability.');
  const button = form.locator('button[type=submit]');
  await button.click();
  await expect(button).toBeDisabled();
  await expect(form).toHaveAttribute('aria-busy', 'true');
  await form.evaluate((el: HTMLFormElement) => el.requestSubmit());
  await expect.poll(() => calls).toBe(1);
  complete();
  await expect(form.getByRole('alert')).toContainText('Unable to submit');
  await expect(button).toBeEnabled();
  await button.click();
  await expect(form.getByRole('status')).toContainText('Your message has been submitted');
  expect(calls).toBe(2);
});

test('Real API routes reject invalid requests without sending any email', async ({ request }) => {
  for (const path of ['/api/resume-request/', '/api/contact/']) {
    const get = await request.get(path);
    expect(get.status()).toBe(405);
    const foreign = await request.post(path, {
      headers: {
        Origin: 'https://foreign.example',
        'Idempotency-Key': '778ae514-652c-4c82-83c1-eb910d2dc434',
      },
      data: { name: 'Visitor', email: 'invalid' },
    });
    expect(foreign.status()).toBe(403);
    const invalid = await request.post(path, {
      headers: {
        Origin: 'http://127.0.0.1:3000',
        'Idempotency-Key': '778ae514-652c-4c82-83c1-eb910d2dc434',
      },
      data: { name: 'Visitor', email: 'invalid' },
    });
    expect(invalid.status()).toBe(400);
    expect((await invalid.json()).ok).toBe(false);
  }
});
