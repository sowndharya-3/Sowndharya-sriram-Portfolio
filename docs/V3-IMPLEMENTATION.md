# Portfolio V3 implementation

**Current application:** The later frontend/backend update replaces static export with a Next.js server and two SMTP notification endpoints. The header's single Resume control opens a request form, and the contact form submits to the backend. LinkedIn is now `https://www.linkedin.com/in/sowndharya-sriram/`. The deployment ZIP contains full application source; it requires a build and server runtime. See [BACKEND-SETUP.md](BACKEND-SETUP.md) and the current results in [VALIDATION.md](VALIDATION.md). The static-host details below describe the earlier V3 delivery; redirects now live in `next.config.ts`.

Implemented in the existing portfolio on 10 December 2026. The later chat instruction changes the proposed YSS identity to **SS**, with a role signature: **Design · Develop · Lead**.

## Project collection and navigation

`src/data/content.json` contains twelve unique records in the requested order: Matrimonial, GenEdit UI, SOL.AI, CRM Platform, ZingMart, Nexlaun AI, Ghoster, Victory Educational, DBS Agencies, New Gen bio science, Predictive Maintenance and Lead Management Platform. The final two were added following owner clarification on 11 December 2026. Each record supplies its order, categories, industry, role, scope, technology status, asset classification, case-study content, related questions and confirmed links. New projects have no invented employer, date, stack, deployment status or external link.

The browser retains one selected preview. Nine category filters use dataset-derived counts and a sliding active background. The selectors have category icons, numbering, active borders, bounded pointer tilt and lighting. Search covers names, descriptions, industries and categories. Previous/Next wraps within the filtered results. Empty searches have a reset action. Mobile filters scroll horizontally; selectors use two columns. Screen readers receive the current result count and preview title.

| Filter                    | Projects |
| ------------------------- | -------: |
| All                       |       12 |
| Web Applications          |        9 |
| Mobile Applications       |        2 |
| Enterprise                |        5 |
| E-commerce                |        4 |
| CRM & Business Operations |        3 |
| Generative AI             |        1 |
| Artificial Intelligence   |        2 |
| Academic                  |        2 |

These counts derive from the dataset. Victory Educational and New Gen bio science belong to both Enterprise and E-commerce. CRM Platform, DBS Agencies and Lead Management Platform remain three separate projects. Predictive Maintenance belongs to Artificial Intelligence; its confirmed role is UI design and annotation, with no model-development claim.

## Case studies and concept visuals

All twelve routes include an introduction, overview, objective/challenge, role and contributions, approach, illustrative user journey, documented scope, technology status, outcome, sources and previous/next navigation. The six added presentations are distinct:

- Ghoster: dark lifestyle storefront, original apparel silhouettes and a mobile product concept.
- Victory Educational: editorial publication storefront, fictional book covers and a mobile catalogue.
- DBS Agencies: a structured operations dashboard with fictional order IDs, illustrative statuses and a workflow overlay.
- New Gen bio science: corporate commerce, poultry/ruminant categories and generic product packaging with no medical or efficacy claims.
- Predictive Maintenance: a computer-vision review workspace with an original SVG sample object, illustrative annotation region and review notes. No model inference or real dataset is shown.
- Lead Management Platform: a CRM workspace with fictional lead records and an illustrative warehouse area. Preview stages and graphics are presentation choices rather than claims about delivered subfeatures.

All previews are explicitly labelled as concepts, not production screenshots. They use HTML/CSS/SVG and reuse the existing motion library; no runtime dependency or heavy 3D library was added. Only the selected project is mounted in the main explorer. NOVA and academic demonstrations retain their existing lazy loading. New motion consists of short transitions and hover interactions, with static reduced-motion alternatives.

## Corrected undergraduate identity

The canonical record and URL are Nexlaun AI and `/projects/nexlaun-ai/`. Academic views, education links, demo names, search, assistant references, metadata and the review resume use that spelling. Sitemap entries derive from the canonical records.

The old address remains only for compatibility: the local preview issues a 308; `vercel.json` supplies a permanent redirect; `public/_redirects` supplies 301 rules for compatible static hosts. An exported noindex page with an immediate HTML refresh and a fallback link supports basic static hosting. The old route is excluded from the project collection and sitemap.

## SS identity

The mark uses two custom interlocking S curves and code-inspired corner brackets. The curves suggest interface design and connected work; the frame references software; the **Design · Develop · Lead** signature makes the role relationship explicit. `src/data/brand.json` defines the geometry used by the inline component and asset generator.

Six SVG variations, the favicon and the social preview are included. Header and footer use the mark; NOVA has a small signature. The header preserves the approved Instrument Serif navigation. The logo has a brief path reveal and restrained hover perspective, orbit and light accent. It never spins continuously, blocks page loading or overrides reduced-motion preferences.

## NOVA, professional content and resume

NOVA retains six categories and now includes 31 curated questions. All twelve projects are selectable from the collection answer. E-commerce, enterprise, CRM and each new project have answers, followups and direct project navigation. The guide uses no external AI model.

The introduction covers the expanded industries. Featured-project highlights derive the value from `projects.length`. Experience duration, employers, education, contact details and professional history remain unchanged.

The private resume review PDF has three pages: professional background, the existing selected work with the Nexlaun correction, and a separate page of six suggested project additions. It remains outside `public/` and requires owner approval before public downloading is enabled.

## Validation and build portability

The production build and TypeScript validation passed. All 12 content/export checks and 24 browser tests passed after adding the two projects on 11 December 2026. Browser coverage includes all 31 NOVA answers, new project links, all filters, search, previous/next previews, the old-route redirects, existing demos, theme/motion persistence, contact and review-resume behavior. Nine affected browser checks passed again after the final preview layout and copy refinements.

No horizontal page overflow was found across home and twelve case studies at 360, 390, 768, 1024, 1440 and 1920 pixels: 78 route/viewport combinations. An additional 24 checks covered both new previews on the home and case-study pages at those widths; their internal content also fits without clipping. Existing WCAG checks passed in both themes and in mobile menus/dialogs. All three pages of the refreshed private resume draft were rendered and visually inspected.

The Windows OneDrive workspace retains compiler cache to avoid the previously observed cleanup issue. V3 exposed a second issue: the export phase could read the previous prerender manifest and omit new routes. `scripts/prepare-build.mjs` invalidates only that generated manifest before a build in this environment. The existing Windows navigation-payload normalization remains in place. Export checks now verify every canonical route and its client-navigation payload.

Final follow-up checks also passed: four affected interaction tests, all four new NOVA routes on a touch device, bounded selector/logo hover transforms and static reduced-motion behavior. The expanded accessibility scan covers home, GenEdit and all four new case studies in both themes. Low-contrast backdrop lettering found in that scan was corrected; both expanded checks passed. The final browser console reported no errors or warnings. The final build includes the contrast correction; no layout-affecting changes followed the responsive checks.

## Missing evidence

See `CONTENT-REVIEW.md` for the full evidence table. The six added projects still need approved screenshots, feature-level records, exact technology stacks, dates, employer associations where applicable, release status and public URLs/repositories. Victory needs real approved book covers; New Gen bio science needs approved product copy and imagery; DBS and Lead Management need anonymized screenshots. Predictive Maintenance needs permitted annotation examples and guidelines. No production capabilities beyond the supplied scope have been inferred from the conceptual artwork.

The site is running locally. No public deployment or external communication was performed.

## Owner corrections and GitHub delivery

The latest correction uses SOL.AI (`/projects/sol-ai/`) and New Gen bio science (`/projects/new-gen-bio-science/`). The previous URLs remain redirect-only aliases. Names are consistent in cards, cases, NOVA, professional experience, visuals, metadata and the private resume draft.

The hero's Development / Design / Direction tag, floating technology bubbles and the fixed Jump to bar have been removed. The portrait was restored again using the original photograph as an identity/smile reference. The hero uses its native 1086 by 1448 resolution; the About image is now 840 by 1120 for sharper high-density displays. Portrait parallax was removed to avoid subpixel softness. Alpha transparency is preserved.

The GitHub upload includes application source, tests, configuration, public assets and documentation. Local environment files, dependencies, generated builds, private review PDFs, image masters, screenshots, local agent configuration and browser traces are ignored.

The later single-photo request removes the About portrait and its caption, retaining the hero portrait. About now has a heading and introduction beside the biography, stacking below 900 pixels. The retired WebP is kept privately; Person structured data uses the hero image. The build, all 12 content checks, and eight affected responsive/accessibility browser checks passed. Desktop and mobile screenshots confirm one on-page portrait and no empty image column. The requested deployment ZIP is saved under `output/deployment/` with the static site's files at its root.

Resume access is now provided only in the header. Repeated controls were removed from the hero, contact, footer and NOVA; the guide points visitors to the header. The header control remains available on small screens, and navigation collapses at 900 pixels to keep it inside the viewport. The footer now aligns branding and social links in two columns, stacking on smaller screens. The production build, 12 content checks and 13 affected browser checks passed; three menu/resume/accessibility checks passed again after the tablet adjustment. Manual checks from 320 to 1440 pixels confirmed a single visible control, working dialog, Escape/focus restoration and mobile navigation.
