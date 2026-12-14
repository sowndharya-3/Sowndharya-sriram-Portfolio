import { expect, test } from '@playwright/test';

test.use({ reducedMotion: 'no-preference' });

test('First visit and refresh replay the actual logo intro without replaying on SPA navigation', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const intro = page.locator('.portfolio-intro');
  await expect(intro).toBeVisible();
  const paths = (parent: string) =>
    page
      .locator(parent + ' .brand-stroke')
      .evaluateAll((nodes) => nodes.map((el) => el.getAttribute('d')));
  const strokes = await paths('.site-header');
  expect(strokes).toHaveLength(2);
  expect(await paths('.intro-emblem')).toEqual(strokes);
  await expect(intro).toHaveCSS('animation-duration', '1.8s');
  await expect(page.locator('.hero h1')).toHaveCSS('animation-play-state', 'paused');
  await page.waitForFunction(
    () => document.documentElement.style.getPropertyValue('--land-x').startsWith('-'),
    null,
    { timeout: 2200 },
  );
  await expect(intro).toBeHidden({ timeout: 2500 });
  await expect(page.locator('.site-header .brand-mark')).toHaveCSS('opacity', '1');
  await expect(page.locator('.hero h1')).toHaveCSS('animation-play-state', 'running');
  await page.locator('.theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(intro).toBeHidden();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(intro).toBeVisible();
  await expect(intro).toBeHidden({ timeout: 2500 });
  await page.locator('.project-index-item').filter({ hasText: 'GenEdit UI' }).click();
  await page.locator('#selected-project-preview .project-image-link').click();
  await expect(page).toHaveURL(/\/projects\/genedit-ui\//);
  await expect(intro).toBeHidden();
  await page.goBack();
  await expect(intro).toBeHidden();
  expect(errors).toEqual([]);
});

test('Direct case study entry keeps its destination and skips with the keyboard', async ({
  page,
}) => {
  await page.goto('/projects/genedit-ui/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.portfolio-intro')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('.portfolio-intro')).toBeHidden({ timeout: 750 });
  await expect(page).toHaveURL(/\/projects\/genedit-ui\/$/);
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
});

test('Mobile intro centers its mark and lets the portrait finish after skipping', async ({
  browser,
}) => {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'no-preference',
  });
  try {
    await page.addInitScript(() => localStorage.setItem('portfolio-theme', 'light'));
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const box = await page.locator('.intro-flight').boundingBox();
    expect(box).toBeTruthy();
    expect(Math.abs(box!.x + box!.width / 2 - 195)).toBeLessThan(1);
    expect(Math.abs(box!.y + box!.height / 2 - 422)).toBeLessThan(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
    await page.getByRole('button', { name: 'Skip intro' }).tap();
    await expect(page.locator('.portfolio-intro')).toBeHidden({ timeout: 750 });
    await expect(page.locator('.hero-portrait')).toHaveCSS('opacity', '1');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  } finally {
    await page.close();
  }
});

for (const mode of ['system', 'saved', 'anchor', 'storage blocked']) {
  test(`Bypass the intro for ${mode}`, async ({ page }) => {
    if (mode === 'system') await page.emulateMedia({ reducedMotion: 'reduce' });
    if (mode === 'saved')
      await page.addInitScript(() => localStorage.setItem('portfolio-motion', 'reduced'));
    if (mode === 'storage blocked')
      await page.addInitScript(() => {
        Object.defineProperty(window, 'sessionStorage', {
          get() {
            throw new DOMException('Unavailable');
          },
        });
      });
    await page.goto(mode === 'anchor' ? '/#contact' : '/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.portfolio-intro')).toBeHidden();
    expect(await page.locator('html').getAttribute('data-intro')).toBeNull();
  });
}

test('Timeout releases the page even if CSS animations stop', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.addStyleTag({
    content: '.portfolio-intro, .portfolio-intro * { animation: none !important; }',
  });
  await expect(page.locator('.portfolio-intro')).toBeVisible();
  await expect(page.locator('.portfolio-intro')).toBeHidden({ timeout: 3200 });
  expect(await page.locator('html').getAttribute('data-intro')).toBeNull();
});
