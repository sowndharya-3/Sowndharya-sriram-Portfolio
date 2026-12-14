import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import data from '../src/data/content.json' with { type: 'json' };
import guide from '../src/data/guide.json' with { type: 'json' };
const expected = [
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
test('NOVA answers, followups, categories and project previews resolve to known content', () => {
  const ids = guide.questions.map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(guide.categories.length, 6);
  for (const q of guide.questions) {
    assert.ok(guide.categories.some((c) => c.id === q.category));
    assert.ok(q.shortAnswer && q.detailedAnswer && q.icon && q.action);
    for (const id of q.followups) assert.ok(ids.includes(id), id);
    for (const slug of q.projectRefs) assert.ok(expected.includes(slug), slug);
    assert.match(
      q.target,
      /^\/(#(about|process|skills|experience|projects|education|ai-lab|contact)|projects\/[a-z-]+\/)$/,
    );
  }
  assert.deepEqual(guide.questions.find((q) => q.id === 'projects-all').projectRefs, expected);
  assert.match(
    guide.questions.find((q) => q.id === 'contact-resume').shortAnswer,
    /Resume in the header/,
  );
  assert.match(data.projects[5].outcome, /not confirmed/);
  assert.equal(data.projects[5].stack.length, 0);
  for (const item of data.education) assert.ok(expected.includes(item.projectSlug));
});
test('One authoritative collection contains exactly the twelve approved projects in order', () => {
  assert.deepEqual(
    data.projects.map((p) => p.slug),
    expected,
  );
  assert.equal(new Set(data.projects.map((p) => p.id)).size, 12);
});
test('Company associations resolve to approved projects only', () => {
  for (const job of data.experience)
    for (const slug of job.projectSlugs) {
      assert.ok(expected.includes(slug));
      assert.equal(data.projects.find((p) => p.slug === slug).company, job.company);
    }
});
test('Every project has one requested professional or academic attribution', () => {
  assert.equal(data.projectAttributions.length, 3);
  const assigned = data.projectAttributions.flatMap((group) =>
    group.projectSlugs.map((slug) => ({ slug, company: group.company ?? group.label })),
  );
  assert.equal(assigned.length, 12);
  assert.equal(new Set(assigned.map(({ slug }) => slug)).size, 12);
  assert.deepEqual(
    data.projectAttributions.map(({ company, label, projectSlugs }) => [
      company ?? label,
      projectSlugs.length,
    ]),
    [
      ['seo9ine', 6],
      ['amasQIS.ai', 4],
      ['Personal & Academic', 2],
    ],
  );
  for (const { slug, company } of assigned)
    assert.equal(
      data.projects.find((project) => project.slug === slug).company,
      company === 'Personal & Academic' ? null : company,
    );
});
test('Research and missing project evidence stay explicitly qualified', () => {
  assert.match(data.projects[1].status, /Phase-I/);
  assert.match(data.projects[1].outcome, /not the completed/);
  assert.ok(data.projects[1].stack.every((s) => /proposed|planned/.test(s)));
  assert.equal(data.projects[4].company, 'seo9ine');
  assert.equal(data.projects[4].stack.length, 0);
  assert.match(data.projects[4].status, /awaiting original documentation/);
});
test('Public content has no excluded projects or personal phone field', () => {
  const text = JSON.stringify(data);
  for (const name of [
    'Custoo',
    'ByteBuddy',
    'Servexa',
    'NewGen Bioscience',
    'Just Post',
    'Smartwave',
    'South Estates',
  ])
    assert.equal(text.toLowerCase().includes(name.toLowerCase()), false);
  assert.equal(Object.hasOwn(data.person, 'phone'), false);
  assert.equal(/\+91\s?\d{10}/.test(text), false);
});
test('No invented project links', () => {
  for (const p of data.projects) {
    assert.equal(p.liveUrl, null);
    assert.equal(p.repositoryUrl, null);
  }
});
test('Production build includes all twelve case studies, metadata and notification routes', async () => {
  const routes = await readdir('.next/server/app/projects');
  for (const slug of expected) {
    assert.ok(routes.includes(`${slug}.html`));
    const html = await readFile(`.next/server/app/projects/${slug}.html`, 'utf8');
    assert.match(html, /<title>[^<]+Case Study/);
    assert.match(html, /application\/ld\+json/);
    assert.match(html, /not production screenshots/);
  }
  const home = await readFile('.next/server/app/index.html', 'utf8');
  assert.match(home, /Sowndharya/);
  assert.match(home, /application\/ld\+json/);
  const handlers = JSON.parse(await readFile('.next/server/app-paths-manifest.json', 'utf8'));
  assert.ok(handlers['/api/resume-request/route']);
  assert.ok(handlers['/api/contact/route']);
  // The restored portrait retains full native detail instead of a smaller,
  // aggressively compressed source; keep a bounded delivery budget.
  assert.ok((await stat('public/images/sowndharya-hero.webp')).size < 350_000);
});
test('Every case study has a server-rendered navigation payload', async () => {
  for (const slug of expected) {
    const payload = await readFile(`.next/server/app/projects/${slug}.rsc`, 'utf8');
    assert.ok(payload.length > 100);
    assert.match(payload, /Case Study/);
  }
});
test('V3 category memberships and new-project provenance match the owner brief', () => {
  const counts = {
    'Web Applications': 9,
    'Mobile Applications': 2,
    Enterprise: 5,
    'E-commerce': 4,
    'CRM & Business Operations': 3,
    'Generative AI': 1,
    'Artificial Intelligence': 2,
    Academic: 2,
  };
  for (const [category, count] of Object.entries(counts))
    assert.equal(data.projects.filter((p) => p.filters.includes(category)).length, count, category);
  assert.deepEqual(
    data.projects.map((p) => p.order),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
  );
  for (const project of data.projects.slice(6)) {
    assert.deepEqual(project.stack, []);
    assert.equal(project.assets.kind, 'concept');
    assert.ok(project.verifiedScope.length && project.missing.length);
    assert.ok(project.relatedQuestions.every((id) => guide.questions.some((q) => q.id === id)));
  }
  for (const slug of ['victory-educational', 'new-gen-bio-science']) {
    const p = data.projects.find((p) => p.slug === slug);
    assert.ok(p.filters.includes('Enterprise') && p.filters.includes('E-commerce'));
  }
});
test('Owner-confirmed contributions preserve the separate CRM and CV annotation scopes', () => {
  const predictive = data.projects.find((p) => p.slug === 'predictive-maintenance');
  const lead = data.projects.find((p) => p.slug === 'lead-management-platform');
  assert.deepEqual(predictive.contributions, [
    'Designed the computer-vision model UI',
    'Performed annotation work for the project',
  ]);
  assert.deepEqual(predictive.filters, ['Artificial Intelligence']);
  assert.match(
    lead.description,
    /Designed and developed the complete CRM platform, including warehouse management/,
  );
  assert.equal(lead.company, 'amasQIS.ai');
  assert.equal(data.projects.find((p) => p.slug === 'crm-platform').company, 'amasQIS.ai');
  assert.equal(predictive.company, 'amasQIS.ai');
  assert.deepEqual(guide.questions.find((q) => q.id === 'projects-crm').projectRefs, [
    'crm-platform',
    'dbs-agencies',
    'lead-management-platform',
  ]);
  for (const project of [predictive, lead]) {
    const question = guide.questions.find((q) => q.id === `project-${project.slug}`);
    assert.equal(question.shortAnswer, project.description);
    assert.equal(question.target, `/projects/${project.slug}/`);
  }
});
test('Nexlaun spelling is canonical and the previous address is only a redirect', async () => {
  assert.equal(/nexlon/i.test(JSON.stringify(data) + JSON.stringify(guide)), false);
  assert.equal(data.projects.filter((p) => p.slug === 'nexlaun-ai').length, 1);
  const redirect = await readFile('.next/server/app/projects/nexlon-ai.html', 'utf8');
  assert.match(redirect, /http-equiv="refresh"/);
  assert.match(redirect, /0;url=\/projects\/nexlaun-ai\//);
  assert.match(redirect, /noindex/);
});
test('The approved SS identity has two custom S paths and portable variants', async () => {
  const brand = JSON.parse(await readFile('src/data/brand.json', 'utf8'));
  assert.equal(brand.name, 'SS');
  assert.deepEqual(
    brand.paths.map((p) => p.letter),
    ['S', 'S'],
  );
  for (const variant of ['primary', 'compact', 'dark', 'light', 'monochrome', 'animated']) {
    const svg = await readFile(`public/brand/ss-${variant}.svg`, 'utf8');
    assert.match(svg, /<path/);
    assert.doesNotMatch(svg, /YSS/);
  }
});
