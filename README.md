# Sowndharya S — Personal Portfolio

A locally built portfolio using Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion and Lucide. The design combines navy sections, ivory editorial layouts, locally hosted fonts and an AI-enhanced portrait with loose hair.

No public deployment has been made. The production export is in `out/`.

## Run locally

Use Node.js 22 LTS and npm. Open a terminal in this project folder:

```powershell
npm ci
npm run dev
```

Open `http://127.0.0.1:3000`. For the production version:

```powershell
npm run build
npm run preview
```

The preview server binds to loopback only. Stop it with Ctrl+C. Scripts call the Node entry points directly to support this Windows folder's spaces and ampersand.

Inside a Windows OneDrive folder, the build preserves Next's generated cache to avoid its cleanup misreading synced directories as links. The build invalidates only the previous prerender manifest so newly added routes enter the static export correctly. Normal cleanup remains enabled elsewhere. Use a fresh checkout for a clean release build; details are in `docs/V2-IMPLEMENTATION.md`.

The build also normalizes generated navigation cache filenames when building on Windows. This addresses the observed [Next.js static-export path issue](https://github.com/vercel/next.js/issues/85374) without modifying Next.js or requiring host-specific rewrite rules. The normalization is a no-op on builds that already produce the expected filenames.

## What's included

- Responsive home page, professional highlights, About, experience, education, certifications and contact.
- One on-page portrait in the hero. About uses an editorial text layout with no repeated photograph.
- Twelve project records in the approved order, with nine filters, live category counts, search, a compact selector grid and twelve static case-study routes.
- Original HTML/CSS project mockups, each explicitly labelled as conceptual.
- Dark and light themes, saved full/reduced motion preferences, an animated active-section indicator.
- Interactive skill nodes, categorized static skills, and a nine-stage development workflow.
- Academic research switcher, GenEdit UI customization/review workspace and a Nexlaun AI marketing simulation, plus six structured prompts and an AI development workflow.
- NOVA, an original CSS robot with six guided topic categories, 31 curated answers, related project previews, followups, search and direct navigation. Its panel loads on demand; it makes no model calls.
- Layered project previews and a desktop cursor follower. The hero technology bubbles and floating Jump to navigation have been removed at the owner's request. Native pointer behavior remains available; touch and reduced-motion visitors get stable alternatives.
- A validated contact form that prepares a mailto draft. It never claims to send mail; the visitor sends from their email app.
- Keyboard navigation, native modal focus handling, visible focus indicators and reduced-motion support.
- Custom SS vector monogram with the role signature Design / Develop / Lead, theme variants, a reduced-motion-aware reveal, favicon and updated social preview.
- Static route metadata and Person/CreativeWork structured data. The previous undergraduate project URL permanently redirects to the corrected Nexlaun AI route in the local server and supplied hosting rules, with an HTML fallback for simple static hosts.

The V3 implementation and missing evidence are recorded in `docs/V3-IMPLEMENTATION.md` and `docs/CONTENT-REVIEW.md`. Regenerate brand SVG variants with `node scripts/create-brand.mjs`, then the social image with `node scripts/create-og.mjs`.

## Content and components

`src/data/content.json` is the source of truth for the person, twelve projects, companies, skills, education, certifications and process. Both the site and resume generator use it. Update confirmed facts here first, then review the corresponding curated answers in `src/data/guide.json`.

```text
src/app/                         Home, case studies, metadata and design tokens
src/components/chrome.tsx        Navigation, resume state, footer
src/components/sections.tsx      Main reusable portfolio sections
src/components/project-visual.tsx  Project-specific conceptual interface artworks
src/components/operations-visuals.tsx CV annotation and CRM/warehouse concept artworks
src/components/project-showcase.tsx Compact filtered project browser
src/components/academic-showcase.tsx UG/PG research and on-demand case demos
src/components/research-demos.tsx  GenEdit and Nexlaun simulations
src/components/ai-lab.tsx         Prompt library and AI workflow
src/components/nova-*.tsx        Original robot, launcher and lazy guided panel
src/components/motion*.tsx       Motion preferences and progressive reveals
src/components/immersive.tsx     Ambient visibility, hero orbs and pointer effects
src/data/content.json            Centralized professional facts
src/data/guide.json              Structured guided questions and answers
public/images/                   Optimized portrait variants
public/og.png                    Social sharing preview
scripts/                        Preview, release validation, resume and OG generation
tests/                          Content and browser checks
output/pdf/                     Corrected resume for private review
output/imagegen/                Full-resolution enhanced portrait
docs/                           Evidence, missing information and asset provenance
```

The site self-hosts Instrument Serif (editorial and header typography), Space Grotesk and JetBrains Mono from Fontsource packages. There are no remote font requests, analytics, cookies or contact-data storage. Only theme and motion preferences persist in the browser.

## Resume review and downloads

The corrected three-page review draft is `output/pdf/sowndharya-resume-review.pdf`. It retains the six earlier projects with the Nexlaun AI correction, preserves verified experience and education, and includes a separate page of six suggested additions, including Predictive Maintenance and Lead Management Platform. The personal phone number is excluded. Its review watermark and information qualifications are intentional.

The header contains the site's only Resume control, available on desktop and mobile. Until the owner reviews and approves the corrected PDF, it opens an accessible explanation and an email request link. NOVA directs visitors to that control. The original outdated PDF and the review draft are not in `public/` or the production export.

After review, place the approved, final PDF at `public/resume/sowndharya-resume.pdf`, set `NEXT_PUBLIC_RESUME_APPROVED=true`, and rebuild. The build fails if that flag is enabled without the file. Do not simply publish the marked review draft.

Regenerate the draft after content changes:

```powershell
python -m pip install reportlab pymupdf pypdf
python scripts/create_resume.py
```

Review rendered pages after any change. The script writes only to `output/pdf/`.

## Environment configuration

No credentials or environment variables are required locally. `.env.example` documents optional settings. Add a `.env.local` file when needed:

- `SITE_URL`: the approved HTTPS origin, without a path. Enables canonical URLs, absolute Open Graph image URLs, all thirteen sitemap entries and indexable robots metadata. Without it, the local build is deliberately `noindex` and its sitemap is empty.
- `NEXT_PUBLIC_RESUME_APPROVED`: set to `true` only after the corrected resume is reviewed and the final file is installed.
- `NEXT_PUBLIC_CONTACT_PHONE`: optional public phone; absent by default. Never put a private number in a public setting unintentionally.

These values are resolved at build time. Rebuild after changing them. Public-prefixed values are visible to visitors.

## Deployment after owner approval

The application uses Next.js static export as described in the [official static export guide](https://nextjs.org/docs/app/guides/static-exports). It needs no runtime application server.

The requested local deployment archive is `output/deployment/sowndharya-portfolio-deployment.zip`. Extract it and upload its contents to the site's root, with `index.html` directly at that root. It contains the built site, an integrity manifest and deployment notes. It is generated locally and excluded from Git. A code change requires a new build and a refreshed archive.

For Vercel, import this repository, use the Next.js framework preset, install with `npm ci`, build with `npm run build`, and use `out` as the output directory if an override is needed. Set the approved production domain as `SITE_URL`. Review a preview deployment before promoting it publicly.

For another static host, upload **only `out/`**, preserve directory index routing and serve `404.html` for missing routes. Do not upload the project root: it contains private review deliverables. All case-study URLs have trailing slashes. Configure HTTPS and platform-appropriate security headers. Do not use a blanket SPA rewrite that changes missing pages into successful responses.

## Validation

```powershell
npm run build
npm run typecheck
npm test
npm run test:browser
npm audit --omit=dev
```

Browser tests use Chromium. On a fresh workstation without its browser binary, install it with `node node_modules/@playwright/test/cli.js install chromium`. The test runner starts the local production preview if one is not running.

See `docs/VALIDATION.md` for observed results and limits, `docs/CONTENT-REVIEW.md` for evidence and information requiring confirmation, and `docs/ASSETS.md` for the portrait prompts and asset paths.
