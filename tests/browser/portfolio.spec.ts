import { test, expect } from '@playwright/test';
import guide from '../../src/data/guide.json';
import { person } from '../../src/data/content.json';
import AxeBuilder from '@axe-core/playwright';
const slugs = [
  'matrimonial',
  'genedit-ui',
  'sol-ai',
  'crm-platform',
  'zingmart',
  'nexlaun-ai',
  'ghoster',
  'victory-educational',
  'dbs-agencies',
  'new-gen-bio-science',
  'predictive-maintenance',
  'lead-management-platform',
];
test('The deployed home page and profile metadata use the current LinkedIn address', async ({
  page,
}) => {
  await page.goto('/');
  const links = page.locator('a[href*="linkedin.com/"]');
  await expect(links.first()).toHaveAttribute('href', person.linkedin);
  for (const link of await links.all()) await expect(link).toHaveAttribute('href', person.linkedin);
  const schema = JSON.parse(
    await page.locator('script[type="application/ld+json"]').first().innerText(),
  );
  expect(schema.sameAs).toContain(person.linkedin);
});
test('Touch visitors get stable skills, no cursor follower and working NOVA navigation', async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: 'no-preference',
  });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3000/');
  await expect(page.locator('.cursor-follower')).toBeHidden();
  await page
    .getByRole('group', { name: 'Skill categories' })
    .getByRole('button', { name: 'Data', exact: true })
    .tap();
  await page.getByRole('button', { name: 'MySQL', exact: false }).tap();
  await expect(page.locator('.skill-description h3')).toHaveText('MySQL');
  await expect(page.locator('.skills-orbit')).toHaveAttribute('data-ambient', 'false');
  await page.getByRole('button', { name: 'Open NOVA portfolio guide' }).tap();
  await page.locator('.nova-categories button').nth(3).tap();
  await page
    .getByRole('button', { name: 'What is your undergraduate project?', exact: true })
    .tap();
  await page.getByRole('link', { name: 'Explore Nexlaun AI', exact: true }).tap();
  await expect(page).toHaveURL(/projects\/nexlaun-ai/);
  await expect(page.locator('.nova-dialog')).toHaveCount(0);
  await context.close();
});
test('NOVA guides every question with valid actions, related projects, back and restart', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open NOVA portfolio guide' }).click();
  const panel = page.getByRole('dialog', { name: /Let’s explore/ });
  await expect(panel).toBeVisible();
  for (const question of guide.questions) {
    await page.getByRole('button', { name: 'Start over', exact: true }).click();
    const category = guide.categories.findIndex((c) => c.id === question.category);
    await page.locator('.nova-categories button').nth(category).click();
    await page.getByRole('button', { name: question.text, exact: true }).click();
    await expect(page.locator('#nova-title')).toHaveText(question.text);
    await expect(page.locator('.assistant-answer')).toContainText(question.shortAnswer);
    await expect(page.locator('.nova-answer-actions > a').first()).toHaveAttribute(
      'href',
      question.target,
    );
    await expect(page.locator('.nova-related > a')).toHaveCount(question.projectRefs.length);
    await page.locator('.nova-followups button').first().click();
    await expect(page.locator('#nova-title')).not.toHaveText(question.text);
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await expect(page.locator('#nova-title')).toHaveText(question.text);
  }
  await page.getByRole('button', { name: 'Start over', exact: true }).click();
  await page.locator('.nova-categories button').nth(5).click();
  await page
    .getByRole('button', {
      name: guide.questions.find((q) => q.id === 'contact-resume')!.text,
      exact: true,
    })
    .click();
  await expect(page.locator('.assistant-answer')).toContainText('Resume in the header');
  await expect(page.locator('.nova-dialog .resume-dialog')).toHaveCount(0);
  await page.getByRole('button', { name: 'Start over', exact: true }).click();
  await page.locator('.nova-categories button').nth(2).click();
  await page
    .getByRole('button', { name: 'What projects have you developed?', exact: true })
    .click();
  await page.locator('.nova-related > a').filter({ hasText: 'Nexlaun AI' }).click();
  await expect(page).toHaveURL(/projects\/nexlaun-ai/);
  await expect(page.locator('.nova-dialog')).toHaveCount(0);
});

test('GenEdit supports devices, customization, compare, accept, reject and architecture', async ({
  page,
}) => {
  await page.goto('/');
  const lab = page.locator('#ai-lab');
  await lab.getByLabel('Choose an interface').selectOption('Login Interface');
  await lab.getByRole('button', { name: 'Preview concept', exact: true }).click();
  await expect(lab.locator('.lab-preview-caption')).toContainText('Login Interface');
  await lab.getByRole('button', { name: 'Compare before' }).click();
  await expect(lab.locator('.lab-preview-caption')).toContainText('Dashboard');
  await lab.getByRole('button', { name: 'Show after' }).click();
  await lab.getByLabel('Layout', { exact: true }).selectOption('Stack');
  await lab.getByLabel('Spacing', { exact: true }).selectOption('Compact');
  await lab.getByLabel('Typography', { exact: true }).selectOption('Editorial');
  await lab.getByLabel('Show supporting components').uncheck();
  await expect(lab.locator('.preview-device')).toHaveAttribute('data-components', 'false');
  for (const device of ['Mobile', 'Tablet', 'Desktop']) {
    await lab.getByRole('button', { name: `${device} preview`, exact: true }).click();
    await expect(lab.locator('.preview-device')).toHaveClass(
      new RegExp(`device-${device.toLowerCase()}`),
    );
  }
  await lab.getByRole('button', { name: 'Accept changes', exact: true }).click();
  await lab.getByRole('button', { name: 'Green accent', exact: true }).click();
  await lab.getByRole('button', { name: 'Reject changes', exact: true }).click();
  await expect(lab.getByRole('button', { name: 'Blue accent', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(lab.locator('.preview-device')).toHaveAttribute('data-layout', 'Stack');
  const nodes = lab.getByRole('group', { name: 'GenEdit architecture' }).getByRole('button');
  for (let i = 0; i < 6; i++) {
    await nodes.nth(i).click();
    await expect(nodes.nth(i)).toHaveAttribute('aria-pressed', 'true');
  }
  await lab.getByRole('button', { name: 'Reset concept preview' }).click();
  await expect(lab.locator('.preview-device')).toHaveAttribute('data-layout', 'Grid');
  await expect(lab.getByLabel('Show supporting components')).toBeChecked();
});

test('Academic switch, Nexlaun simulations and education links work', async ({ page }) => {
  await page.goto('/');
  const academic = page.locator('#academic');
  await academic.getByRole('button', { name: /Undergraduate/ }).click();
  await expect(academic.locator('.academic-copy h3')).toHaveText('Nexlaun AI.');
  await academic.getByRole('button', { name: 'Try the portfolio demo' }).click();
  for (const product of ['0', '1', '2']) {
    await academic.getByLabel('Sample product').selectOption(product);
    await academic.getByRole('button', { name: 'Explore recommendations' }).click();
    await expect(academic.locator('.recommendation')).toHaveCount(3);
  }
  await expect(academic.locator('.lab-disclosure')).toContainText('Simulated portfolio demo');
  await academic.getByRole('button', { name: 'Reset Nexlaun demo' }).click();
  await expect(academic.locator('.recommendation')).toHaveCount(0);
  await academic.getByRole('button', { name: /Postgraduate/ }).click();
  await expect(academic.locator('#academic-demo')).toHaveCount(0);
  await page.locator('.education-project').last().click();
  await expect(page).toHaveURL(/nexlaun-ai/);
  await page.getByRole('button', { name: 'Try the portfolio demo' }).click();
  await expect(page.getByLabel('Sample product')).toBeVisible();
});

test('Motion preference persists, honors the OS and preserves working controls', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to reduced motion' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
  await page.locator('.project-index-item').filter({ hasText: 'Nexlaun AI' }).click();
  await expect(page.locator('.project-stage-copy h3')).toHaveText('Nexlaun AI');
  await page.getByRole('button', { name: 'Switch to full motion' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'full');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
  await expect(
    page.getByRole('button', { name: 'Reduced motion follows your system setting' }),
  ).toBeDisabled();
});

test('Skills remain selectable and experience areas are interactive without hero bubbles', async ({
  page,
}) => {
  await page.goto('/');
  await page
    .getByRole('group', { name: 'Skill categories' })
    .getByRole('button', { name: 'Data', exact: true })
    .click();
  await page.getByRole('button', { name: 'MySQL', exact: false }).click();
  await expect(page.locator('.skill-description h3')).toHaveText('MySQL');
  await expect(
    page
      .getByRole('group', { name: 'Skill categories' })
      .getByRole('button', { name: 'Data', exact: true }),
  ).toHaveAttribute('aria-pressed', 'true');
  await page
    .getByRole('group', { name: 'Professional timeline' })
    .getByRole('button', { name: /amasQIS/ })
    .click();
  await expect(page.locator('.experience-detail > .eyebrow')).toHaveText('amasQIS.ai');
  await page
    .getByRole('group', { name: 'Responsibility areas' })
    .getByRole('button', { name: 'Energy platform' })
    .click();
  await expect(page.locator('.experience-detail li')).toHaveCount(1);
  await expect(page.locator('.experience-detail li')).toContainText('SOL.AI');
});
test('All routes load, with the exact twelve projects and working next-project navigation', async ({
  page,
}) => {
  const errors: string[] = [];
  const failedRequests: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (response) => {
    if (response.status() >= 400) failedRequests.push(response.url());
  });
  await page.goto('/');
  await expect(page.locator('.project-index-item')).toHaveCount(12);
  for (let i = 0; i < slugs.length; i++) {
    const response = await page.goto(`/projects/${slugs[i]}/`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page).toHaveTitle(/Case Study/);
    await expect(page.locator('.case-next > a').nth(1)).toHaveAttribute(
      'href',
      `/projects/${slugs[(i - 1 + slugs.length) % slugs.length]}/`,
    );
    const next = page.locator('.case-next>a').last();
    await expect(next).toHaveAttribute('href', `/projects/${slugs[(i + 1) % slugs.length]}/`);
    await next.click();
    await expect(page).toHaveURL(new RegExp(slugs[(i + 1) % slugs.length]));
  }
  expect(errors).toEqual([]);
  expect(failedRequests).toEqual([]);
  const missing = await page.goto('/projects/not-a-project/');
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: /Nothing here/ })).toBeVisible();
});
test('Filtering preserves project identity and supports every category', async ({ page }) => {
  await page.goto('/');
  const filters = page.getByRole('group', { name: 'Filter projects' });
  for (const [name, count] of [
    ['Web Applications', 9],
    ['Mobile Applications', 2],
    ['Enterprise', 5],
    ['E-commerce', 4],
    ['CRM & Business Operations', 3],
    ['Generative AI', 1],
    ['Academic', 2],
    ['Artificial Intelligence', 2],
    ['All', 12],
  ] as const) {
    await filters.getByRole('button', { name, exact: true }).click();
    await expect(page.locator('.project-index-item')).toHaveCount(count);
    await expect(filters.getByRole('button', { name, exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  }
  await page.locator('.project-index-item').filter({ hasText: 'Nexlaun AI' }).click();
  await page.locator('#projects .project-image-link').click();
  await expect(page).toHaveURL(/nexlaun-ai/);
});
test('V3 search, cyclic previews and corrected-route redirects work', async ({ page, request }) => {
  await page.goto('/');
  const search = page.getByRole('searchbox', { name: 'Search projects' });
  await search.fill('biosciences');
  await expect(page.locator('.project-index-item')).toHaveCount(1);
  await expect(page.locator('.project-stage-copy h3')).toHaveText('New Gen bio science');
  await expect(
    page.getByRole('button', { name: 'Next project preview', exact: true }),
  ).toBeDisabled();
  await search.fill('no matching project');
  await expect(page.locator('.project-empty')).toBeVisible();
  await page.getByRole('button', { name: 'Show all projects', exact: true }).click();
  await expect(page.locator('.project-index-item')).toHaveCount(12);
  await page.getByRole('button', { name: 'Previous project preview', exact: true }).click();
  await expect(page.locator('.project-stage-copy h3')).toHaveText('Lead Management Platform');
  await page.getByRole('button', { name: 'Next project preview', exact: true }).click();
  await expect(page.locator('.project-stage-copy h3')).toHaveText('Matrimonial');
  const response = await request.get('/projects/nexlon-ai/', { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers().location).toBe('/projects/nexlaun-ai/');
  await page.goto('/projects/nexlon-ai/');
  await expect(page).toHaveURL(/\/projects\/nexlaun-ai\//);
  for (const [previous, current] of [
    ['aiosol', 'sol-ai'],
    ['neugen-biosciences', 'new-gen-bio-science'],
  ]) {
    const response = await request.get(`/projects/${previous}/`, { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers().location).toBe(`/projects/${current}/`);
    await page.goto(`/projects/${previous}/`);
    await expect(page).toHaveURL(new RegExp(`/projects/${current}/`));
    await expect(page.locator('h1')).toBeVisible();
  }
});

test('Mobile project category menu matches both themes and supports touch, outside click and keys', async ({
  page,
}) => {
  for (const width of [360, 390, 430]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto('/#projects');
    for (const theme of ['dark', 'light'] as const) {
      const currentTheme = await page.locator('html').getAttribute('data-theme');
      if (currentTheme !== theme) {
        await page.getByRole('button', { name: `Switch to ${theme} theme` }).click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      }
      const picker = page.locator('.category-picker');
      const trigger = picker.locator('.project-picker-trigger');
      await expect(trigger).toHaveText('All work');
      await trigger.click();
      const menu = page.getByRole('listbox', { name: 'Project category' });
      await expect(menu).toBeVisible();
      const colors = await menu.evaluate((node) => {
        const sample = document.createElement('span');
        sample.style.color = getComputedStyle(document.documentElement)
          .getPropertyValue('--surface')
          .trim();
        document.body.append(sample);
        const themeSurface = getComputedStyle(sample).color;
        sample.remove();
        return [getComputedStyle(node).backgroundColor, themeSurface];
      });
      expect(colors[0]).toBe(colors[1]);
      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
      await trigger.focus();
      await page.keyboard.press('ArrowDown');
      await expect(menu.getByRole('option', { name: /All/ })).toBeFocused();
      await menu.getByRole('option', { name: /Academic/ }).click();
      await expect(page.locator('.project-index-item')).toHaveCount(2);
      await expect(picker.getByRole('button', { name: 'Academic' })).toBeVisible();
      await picker.getByRole('button', { name: 'Academic' }).click();
      await menu.getByRole('option', { name: /All/ }).click();
      await expect(page.locator('.project-index-item')).toHaveCount(12);
      await picker.getByRole('button', { name: 'All work' }).click();
      await page.locator('.hero-copy').click();
      await expect(menu).toBeHidden();
    }
  }
});

test('Every new NOVA project card opens its case study', async ({ page }) => {
  for (const slug of slugs.slice(6)) {
    await page.goto('/');
    await page.getByRole('button', { name: 'Open NOVA portfolio guide' }).click();
    await page.locator('.nova-categories button').nth(2).click();
    const question = guide.questions.find((q) => q.id === `project-${slug}`)!;
    await page.getByRole('button', { name: question.text, exact: true }).click();
    await page.locator('.nova-related > a').first().click();
    await expect(page).toHaveURL(new RegExp(`/projects/${slug}/`));
    await expect(page.locator('.nova-dialog')).toHaveCount(0);
  }
});

test('Theme survives reload and mobile navigation closes with Escape and selection', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  const menu = page.getByRole('button', { name: 'Open navigation menu' });
  await menu.click();
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await menu.click();
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Projects', exact: true })
    .click();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(page).toHaveURL(/#projects/);
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
});
test('Skill categories, static alternative and all lifecycle stages work', async ({ page }) => {
  await page.goto('/');
  await page
    .getByRole('group', { name: 'Skill categories' })
    .getByRole('button', { name: 'Data', exact: true })
    .click();
  await page.getByRole('button', { name: 'PostgreSQL', exact: false }).click();
  await expect(page.locator('.skill-description h3')).toHaveText('PostgreSQL');
  await page.getByRole('button', { name: 'List view', exact: true }).click();
  await expect(page.locator('.skills-static>div')).toHaveCount(8);
  await page.getByRole('button', { name: 'Playground view' }).click();
  await expect(page.locator('.skills-orbit')).toBeVisible();
  const buttons = page.getByRole('group', { name: 'Development lifecycle' }).getByRole('button');
  for (let i = 0; i < 9; i++) {
    await buttons.nth(i).click();
    await expect(buttons.nth(i)).toHaveAttribute('aria-pressed', 'true');
    expect(await page.locator('.process-detail h3').textContent()).toBeTruthy();
  }
});
test('AI Lab exposes working concept variations with honest labels', async ({ page }) => {
  await page.goto('/');
  for (const kind of [
    'Login Interface',
    'E-commerce Interface',
    'Portfolio Interface',
    'Mobile Application UI',
    'Dashboard',
  ]) {
    await page.getByLabel('Choose an interface').selectOption(kind);
    await page.getByRole('button', { name: 'Preview concept', exact: true }).click();
    await expect(page.locator('.lab-preview-caption')).toContainText(kind);
  }
  await page.getByRole('button', { name: 'Green accent', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Green accent', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByRole('button', { name: 'Reset concept preview' }).click();
  await expect(page.getByRole('button', { name: 'Blue accent', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page.locator('.lab-disclosure')).toContainText('not live AI generation');
  await page.getByRole('button', { name: 'Prompt library', exact: true }).click();
  await page.getByRole('button', { name: 'Debugging', exact: true }).click();
  await expect(page.locator('.prompt-code pre')).toContainText(
    'Do not claim to have executed code',
  );
  await page.getByRole('button', { name: 'My AI workflow', exact: true }).click();
  await expect(page.locator('.ai-workflow-stages>div')).toHaveCount(7);
});
test('One header resume control offers a request form and the guide refuses unknown claims', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('.resume-dialog')).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Resume', exact: true })).toHaveCount(1);
  await page.getByRole('button', { name: 'Resume', exact: true }).click();
  await expect(page.locator('.resume-dialog[open]')).toBeVisible();
  await expect(
    page.locator('.resume-dialog').getByRole('link', { name: 'Email me directly' }),
  ).toHaveAttribute('href', /^mailto:/);
  await page.keyboard.press('Escape');
  await expect(page.locator('.resume-dialog[open]')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Resume', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Open NOVA portfolio guide' }).click();
  await page.locator('.nova-categories button').filter({ hasText: 'Projects' }).click();
  await page.getByRole('button', { name: 'What is ZingMart?', exact: true }).click();
  await expect(page.locator('.assistant-answer')).toContainText('unverified');
  await page.getByRole('button', { name: 'Start over', exact: true }).click();
  await page.getByLabel('Search verified answers').fill('awards won');
  await expect(page.locator('.nova-questions')).toContainText(
    'not available in the verified portfolio',
  );
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open NOVA portfolio guide' })).toBeFocused();
});
test('Contact validates inputs and submits a message to the backend', async ({ page }) => {
  let submitted: Record<string, string> | undefined;
  await page.route('**/api/contact/', async (route) => {
    submitted = route.request().postDataJSON();
    await route.fulfill({
      status: 202,
      contentType: 'application/json',
      body: JSON.stringify({ ok: true }),
    });
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Send Message', exact: true }).click();
  expect(
    await page
      .locator('#contact input[name=name]')
      .evaluate((el: HTMLInputElement) => el.validity.valid),
  ).toBe(false);
  await page.locator('#contact input[name=name]').fill('Portfolio QA');
  await page.locator('#contact input[name=email]').fill('qa@example.com');
  await page.locator('#contact input[name=company]').fill('Example & Co');
  await page.locator('#contact input[name=subject]').fill('A project & an idea');
  await page
    .locator('#contact textarea[name=message]')
    .fill('Testing the mocked contact endpoint. No message will be sent.');
  await page.getByRole('button', { name: 'Send Message', exact: true }).click();
  await expect(page.locator('#contact .form-status')).toContainText(
    'Your message has been submitted',
  );
  expect(submitted?.subject).toBe('A project & an idea');
  expect(submitted?.company).toBe('Example & Co');
  await expect(page.locator('#contact input[name=name]')).toHaveValue('');
});
for (const width of [360, 390, 768, 1024, 1440, 1920])
  test(`No horizontal overflow at ${width}px on home and all case studies`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', ...slugs.map((s) => `/projects/${s}/`)]) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const sizes = await page.evaluate(() => ({
        actual: document.documentElement.scrollWidth,
        visible: document.documentElement.clientWidth,
      }));
      expect(sizes.actual, `${path}: ${JSON.stringify(sizes)}`).toBeLessThanOrEqual(sizes.visible);
    }
  });
for (const theme of ['dark', 'light'])
  test(`WCAG checks on ${theme} home and case study`, async ({ page }) => {
    for (const route of [
      '/',
      '/projects/genedit-ui/',
      ...slugs.slice(6).map((slug) => `/projects/${slug}/`),
    ]) {
      await page.goto(route);
      await page.evaluate((t) => {
        document.documentElement.dataset.theme = t;
      }, theme);
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        result.violations.map((v) => ({
          id: v.id,
          description: v.description,
          nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
        })),
      ).toEqual([]);
    }
  });
test('Mobile menu, dialogs and alternative lab views remain accessible', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const scan = async () => {
    const r = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      r.violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
      })),
    ).toEqual([]);
  };
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await scan();
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await nav.getByRole('link', { name: 'Contact', exact: true }).focus();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Close navigation menu' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(nav.getByRole('link', { name: 'Home', exact: true })).toBeFocused();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Resume', exact: true }).click();
  await scan();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Open NOVA portfolio guide' }).click();
  await scan();
  await page.keyboard.press('Escape');
  for (const kind of [
    'Login Interface',
    'E-commerce Interface',
    'Portfolio Interface',
    'Mobile Application UI',
  ]) {
    await page.getByLabel('Choose an interface').selectOption(kind);
    await page.getByRole('button', { name: 'Preview concept', exact: true }).click();
    await scan();
  }
  await page.getByRole('button', { name: 'Prompt library', exact: true }).click();
  await scan();
  await page.getByRole('button', { name: 'My AI workflow', exact: true }).click();
  await scan();
});
