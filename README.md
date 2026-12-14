# Sowndharya S — Personal Portfolio

A locally built portfolio using Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion and Lucide. The design combines navy sections, ivory editorial layouts, locally hosted fonts and an AI-enhanced portrait with loose hair.

The first visit opens with a 1.8-second animation of the existing SS mark. Both forms use Node.js routes and Gmail SMTP. See the [production activation guide](docs/BACKEND-SETUP.md) for the private Vercel settings and inbox test.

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

Inside a Windows OneDrive folder, the build preserves Next's compiler cache and clears the previous prerender manifest and persisted route-cache files to avoid synced-directory cleanup problems and stale pages. Stop the production preview before rebuilding, then restart it. Production output is in `.next/`. The former `out/` static export is obsolete: POST notification endpoints require the Next.js server.

## What's included

- Responsive home page, professional highlights, About, experience, education, certifications and contact.
- One on-page portrait in the hero. The About section features a floating stack of tiles with the SS monogram, a pen nib and code brackets. The SVG illustration tilts with the pointer, pauses offscreen and stays still when reduced motion is enabled.
- Twelve project records in the approved order, with nine filters, live category counts, search, a compact selector grid and twelve static case-study routes.
- Original HTML/CSS project mockups, each explicitly labelled as conceptual.
- Dark and light themes, saved full/reduced motion preferences, an animated active-section indicator.
- Interactive skill nodes, categorized static skills, and a nine-stage development workflow.
- Academic research switcher, GenEdit UI customization/review workspace and a Nexlaun AI marketing simulation, plus six structured prompts and an AI development workflow.
- NOVA, an original CSS robot with six guided topic categories, 31 curated answers, related project previews, followups, search and direct navigation. Its panel loads on demand; it makes no model calls.
- Layered project previews and a desktop cursor follower. The hero technology bubbles and floating Jump to navigation have been removed at the owner's request. Native pointer behavior remains available; touch and reduced-motion visitors get stable alternatives.
- A single header Resume control with an accessible request form, plus a contact form. Both submit to server endpoints that email the owner through SMTP. The visitor's address is set as Reply-To.
- Server validation, bounded request bodies, same-origin checks, a honeypot, basic process-local throttling and duplicate-attempt handling. Failed requests preserve form input. When email delivery is unavailable, a fallback opens a prefilled draft that visitors can send from their own email app.
- Keyboard navigation, native modal focus handling, visible focus indicators and reduced-motion support.
- Custom SS vector monogram with the role signature Design / Develop / Lead, theme variants, a reduced-motion-aware reveal, favicon and updated social preview.
- Prerendered pages, route metadata and Person/CreativeWork structured data. Legacy project addresses permanently redirect through `next.config.ts` on both local and Vercel deployments.

The V3 implementation and missing evidence are recorded in `docs/V3-IMPLEMENTATION.md` and `docs/CONTENT-REVIEW.md`. Regenerate brand SVG variants with `node scripts/create-brand.mjs`, then the social image with `node scripts/create-og.mjs`.

## Content and components

`src/data/content.json` is the source of truth for the person, twelve projects, companies, skills, education, certifications and process. Both the site and resume generator use it. Update confirmed facts here first, then review the corresponding curated answers in `src/data/guide.json`.

```text
src/app/                         Home, case studies, metadata and design tokens
src/app/api/                     Resume-request and contact POST routes
src/server/notifications.ts      Validation, SMTP delivery and request protection
src/components/resume-request.tsx Single header resume request dialog
src/components/use-portfolio-request.ts Form submission and retry state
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
scripts/                        Release validation, mail check and deployment packaging
tests/                          Content, backend and browser checks
output/pdf/                     Corrected resume for private review
output/imagegen/                Full-resolution enhanced portrait
docs/                           Evidence, missing information and asset provenance
```

The site self-hosts Instrument Serif, Space Grotesk and JetBrains Mono. There are no analytics or remote font requests. The browser stores theme and motion preferences locally. A session flag (`portfolio-intro-seen`) prevents a repeat intro. Submitted contact details go to the owner through the configured email provider. The application does not create a contact database or log submitted personal details. Process-local protection caches keep hashes, counters and send-result flags temporarily.

The intro shares the header's `BrandMark` paths. Its pre-paint script and CSS work independently of hydration and image loading. Opening a direct case study preserves its URL. Deep anchors, reduced motion and unavailable storage bypass the intro. Visitors can skip with the button, a key, a click or scrolling. A 2.3-second timeout releases the page if animation events fail.

## Resume review and downloads

The corrected three-page review draft is `output/pdf/sowndharya-resume-review.pdf`. It retains the six earlier projects with the Nexlaun AI correction, preserves verified experience and education, and includes a separate page of six suggested additions, including Predictive Maintenance and Lead Management Platform. The personal phone number is excluded. Its review watermark and information qualifications are intentional.

The header contains the site's only Resume control, available on desktop and mobile. It opens a form for name, email, optional company and message. The backend notifies `sowndharyasriram3@gmail.com` after submission. NOVA directs visitors to that control. The private review draft is not published.

After review, place the approved final PDF at `public/resume/sowndharya-resume.pdf`, set `NEXT_PUBLIC_RESUME_APPROVED=true`, and rebuild. Its download link then appears after a successful request. The build fails if that flag is enabled without the file. This is not access control: an approved file in `public/` can also be reached directly, and direct downloads do not send notifications.

Regenerate the draft after content changes:

```powershell
python -m pip install reportlab pymupdf pypdf
python scripts/create_resume.py
```

Review rendered pages after any change. The script writes only to `output/pdf/`.

## Environment configuration

The interface runs without credentials. Actual notifications require SMTP settings. Copy `.env.example` to `.env.local` for local use, or add the values in Vercel's Environment Variables settings. Follow [the Gmail and Vercel setup guide](docs/BACKEND-SETUP.md).

- `SMTP_USER`: the sending account, normally `sowndharyasriram3@gmail.com`.
- `SMTP_PASSWORD`: a dedicated Google app password, added privately. Never commit it or prefix it with `NEXT_PUBLIC_`.
- `SMTP_HOST` / `SMTP_PORT`: default to `smtp.gmail.com` / `465`; port `587` requires STARTTLS.
- Gmail always sends as `SMTP_USER`. Other providers can optionally set an authorized `SMTP_FROM`.
- `NOTIFICATION_EMAIL`: recipient; defaults to the owner's existing portfolio email.

- `SITE_URL`: the approved HTTPS origin, without a path. Enables canonical URLs, absolute Open Graph image URLs, all thirteen sitemap entries and indexable robots metadata. Without it, the local build is deliberately `noindex` and its sitemap is empty.
- `NEXT_PUBLIC_RESUME_APPROVED`: set to `true` only after the corrected resume is reviewed and the final file is installed.
- `NEXT_PUBLIC_CONTACT_PHONE`: optional public phone; absent by default. Never put a private number in a public setting unintentionally.

SMTP settings are server-only and read at request time. Site metadata and public-prefixed settings are resolved at build time. Redeploy after changing Vercel environment variables. Missing SMTP configuration returns an honest unavailable response rather than claiming a notification was sent.

## Vercel deployment

Use the existing Vercel project connected to this repository with the Next.js preset, `npm ci` and `npm run build`. Leave Output Directory automatic. Add the SMTP settings privately and retain the approved `SITE_URL`. The pages stay prerendered while the two API routes run as server functions. See [Next.js server deployment](https://nextjs.org/docs/app/getting-started/deploying).

The single archive remains `output/deployment/sowndharya-portfolio-deployment.zip`, but now contains the full application source, lockfile, configuration, documentation and integrity manifest. Extract it to work with the application, then build/deploy through Vercel or a Node server. Uploading it to a static-only host will not run the notification backend. Dependencies, private files, credentials and generated caches are excluded. Regenerate it with `npm run package:deployment` after a successful build.

For a Node host, run `npm ci`, `npm run build`, then `npm start`. For production abuse controls, configure Vercel Firewall limits on both POST endpoints. The built-in memory limits and retry cache do not span serverless instances; SMTP can also accept a message before a connection error, so uncertain retries can occasionally duplicate a notification. SMTP acceptance is not an inbox-delivery receipt.

## Validation

```powershell
npm run build
npm run typecheck
npm test
npm run test:browser
npm audit --omit=dev
npm run check:email
```

Browser tests use Chromium. On a fresh workstation without its browser binary, install it with `node node_modules/@playwright/test/cli.js install chromium`. The test runner starts the local production preview if one is not running. The report is in `test-results/results.json`. In Windows OneDrive workspaces, temporary traces are stored under the system temp directory to avoid sync locks.

`check:email` verifies SMTP authentication without sending mail. Automated tests use local delivery stubs. After deployment and credential setup, submit one real contact enquiry and confirm it reaches the inbox.

See `docs/VALIDATION.md` for observed results and limits, `docs/CONTENT-REVIEW.md` for evidence and information requiring confirmation, and `docs/ASSETS.md` for the portrait prompts and asset paths.
