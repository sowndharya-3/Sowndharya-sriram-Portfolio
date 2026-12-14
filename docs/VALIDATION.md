# Portfolio validation

## Current application · 14 December 2026

The production Next.js build and TypeScript checks passed. The build includes twelve case studies and the two server routes for résumé requests and contact messages. The production dependency audit found no known vulnerabilities.

- All 27 content and server tests passed. They cover project data, generated routes, request validation, recipient restrictions, duplicate submissions, rate limits, missing settings, mail delivery failures, HTML escaping, safe reply links and IST timestamps.
- All 38 Chromium tests passed. Coverage includes the SS intro and its fail-safe timeout, session persistence, stored and system motion preferences, inaccessible storage, keyboard and touch skipping, contact acceptance, the LinkedIn address, both forms, email fallback, NOVA, mobile navigation, accessibility in both themes and six viewport widths across all thirteen pages.
- Additional intro checks ran in WebKit at 375×812 and 768×1024, Firefox at 1366×768, and Chromium at 360×800 and 844×390. The SS reveal ended at 1.8 seconds, the header and hero kept their positions, and reloading skipped the intro. No browser errors were reported. These were emulated viewports. Chromium reported zero layout shift in both runs.
- A separate local integration check ran the production server against a temporary TLS mail server on loopback port 465. The résumé and contact endpoints each received an original request and an identical retry. The test server accepted two messages in total. Both had the expected subject, body, recipient, request reference and Reply-To address. The contact notification contained both plain text and responsive HTML with escaped content. No external mail was sent.
- In a further browser check against the loopback server, the SMTP recipient was deliberately rejected with 550. The contact form returned a generic 503, kept the visitor's input and allowed a retry. The same request ID then succeeded and delivered one message. No SMTP error details appeared in the response.
- With Gmail credentials absent, the local configuration check reported the missing settings. The actual résumé endpoint returned 503 for a valid request, preserved the visitor's input and provided an email alternative. The private three-page résumé draft was rendered and its updated LinkedIn hyperlink was verified.

The Windows OneDrive build now clears persisted page responses so the preview serves the latest build. Playwright stores temporary traces outside the synced folder to prevent a file lock that previously interrupted test cleanup.

The local mail check cannot verify a Google account or Gmail inbox delivery. See [the activation guide](BACKEND-SETUP.md) for the remaining Gmail and Vercel steps. The earlier static build results below are historical.

## V2 record

The [V3 implementation record](V3-IMPLEMENTATION.md) describes the expansion to twelve projects, the corrected Nexlaun AI name and the custom SS identity.

Validated locally on Windows on 10 December 2026 against the production static export.

## Observed results

- Production build and TypeScript checks passed. Home, six project routes, custom 404, robots and sitemap exported. Canonical/indexing settings remain gated on a real production domain.
- **8 content/export tests passed.** They enforce the six-project order, company and education references, NOVA question/followup/action references, qualified research claims, excluded projects/private phone omission, route metadata, portrait size and portable navigation payloads.
- Browser validation covers every project/filter/next-project route, 404/network behavior, theme persistence, mobile menu focus, skills, company/responsibility selection, all nine process stages, all five interface concepts, GenEdit customization/review/reset, architecture selection, Nexlon samples/reset, academic switching, education links, all 22 NOVA questions and followups, back/restart/search/navigation, nested resume focus behavior and contact validation/draft creation.
- No horizontal overflow on home and all six case studies at **360, 390, 768, 1024, 1440 and 1920 pixels**: 42 route/viewport combinations.
- Automated axe checks found no violations in the checked WCAG 2 A/AA, 2.1 AA and 2.2 AA rules. Coverage includes dark/light home and GenEdit case study, mobile menu, resume/NOVA dialogs, alternate interface previews, prompt library and AI workflow.
- Saved reduced-motion preference persists through reload. OS reduced motion takes priority and disables the full-motion switch. Project browsing and demos remain functional.
- Manual full-motion review confirmed the desktop cursor's Explore state, active hero motion while visible and paused hero motion after scrolling away. Native pointer remains visible. No console errors were reported in the final browser review.
- Both themes, desktop/mobile NOVA, academic scenes and demos were visually inspected. The existing enhanced portrait was retained unchanged.
- Resume regenerated with all six projects, rendered with PyMuPDF, and visually inspected as **two pages**. It remains outside the public export with its review marking.

**22 Chromium browser tests passed** on the final build, including touch input emulation. Results are recorded in `test-results/results.json`; run `npm run test:browser` to reproduce them.

## Issues resolved during V2 validation

- Nested resume Escape events originally dismissed NOVA too. Escape/cancel handling now distinguishes the active dialog, and returning from the resume keeps NOVA open.
- Escape from the verified-answer search now closes NOVA and restores launcher focus consistently.
- Customization labels explicitly identify their selects. GenEdit's AI Lab workspace loads on the client, avoiding input before hydration attaches handlers.
- A decorative hero orbit extended a few pixels beyond small screens. The artwork now contains its geometry without hiding page content.
- NOVA's modal centers explicitly despite the CSS reset, and compact mobile layouts preserve all categories and actions.
- The added undergraduate project initially pushed the resume's review note onto a third page. Spacing was adjusted without removing the six-project content.
- OneDrive reparse-point directories caused Next's cleanup to fail. The supported `cleanDistDir` configuration preserves generated cache only for Windows OneDrive builds; normal cleanup applies elsewhere. See `V2-IMPLEMENTATION.md`.
- The existing Windows export filename normalization remains in the build and is verified by route/payload tests.

## Visual evidence

- `output/preview/v2-desktop.png` and `v2-mobile.png`: home at desktop/mobile widths.
- `output/preview/v2-nova.png`, `v2-nova-mobile.png`, `v2-nova-projects.png`: guide and related projects.
- `output/preview/v2-academic.png`, `v2-lab.png`, `v2-nexlon.png`, `v2-light.png`: research and demo views.
- `output/preview/resume-v2-page-1.png` and `resume-v2-page-2.png`: rendered resume review.

## Practical limits

Browser checks use Chromium, including emulated mobile/touch input. Physical devices, Safari and Firefox were not tested. Automated accessibility checks are not a complete conformance certification. No Lighthouse or production-network score is claimed.

CSS/Motion supply the visual depth without a WebGL engine or new runtime dependency. Portraits remain compressed WebP, fonts are local, the assistant is loaded on request, and continuous motion pauses when hidden/offscreen where applicable.

The contact form prepares an email draft. NOVA uses curated verified answers. GenEdit and Nexlon are explicitly labelled simulations. Original project assets and unverified implementation details are listed in `CONTENT-REVIEW.md`. Resume approval and publication remain pending. No public deployment or external message was made.
