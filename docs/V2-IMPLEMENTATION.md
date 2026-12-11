# Portfolio V2 implementation

Implemented in the existing Next.js/React/Motion project. The navy, blue and ivory design, theme switcher, loose-hair portrait, professional facts, contact workflow and resume review gate are retained. No public deployment was made.

## Interaction architecture

- The floating header uses an animated active pill, restrained magnetic links and text transitions. Quick section links and NOVA provide direct routes through the page.
- Hero technology orbs represent documented skills. Selecting an orb opens the matching skill/category. Portrait, foreground and background move at separate depths without changing facial geometry.
- The optional desktop cursor follower uses a single interpolated animation frame loop that stops when settled, hidden or disabled. It supports project, drag, link, external-link and robot contexts, preserves the native cursor, and ignores form fields and dialogs.
- `motion-preferences.tsx` centralizes timing, spring settings and a saved full/reduced preference. OS reduced motion takes priority. CSS and Motion respect the same effective preference, including before hydration.
- Ambient hero and skills motion pauses outside the viewport and when the document is hidden. Touch input has stable orbs and no drag/tilt/cursor effects. Event listeners, observers, animation frames and demo timers are cleaned up.
- The project browser uses one canonical six-project collection. Selection displays a large original conceptual scene; filters, routes, next-project navigation, schema, assistant references and the resume include Nexlon AI.
- Academic research has a PG/UG switcher without duplicate project records. The two project pages expose their own on-demand experiments. Education links to the relevant research.
- The career timeline switches between companies and filters responsibilities by contribution area. The broader nine-stage process remains available.

## Research experiments

GenEdit UI provides five prepared interface prompts, a short assembly transition, desktop/tablet/mobile preview widths, color/layout/spacing/type/component controls, accepted-versus-pending comparison, accept/reject/reset actions and selectable architecture nodes. AI Lab loads this workspace on the client so controls cannot accept input before their handlers are ready.

Nexlon AI lets visitors choose among three sample products and reveal illustrative season, marketing and promotion recommendations. It also presents the six-step conceptual workflow. Reset clears the result.

Both demos are deterministic portfolio simulations. They call no model, store no user input and do not represent completed academic implementations. GenEdit retains its documented Phase-I status. Nexlon's model, dataset, stack and measured results remain unverified.

## NOVA

The robot is original CSS geometry with a layered head, visor, eyes, antenna, body and arms. It floats and blinks subtly, responds to hover, and changes expression during guided interactions. No third-party character or downloaded 3D model is used.

The launcher loads its native modal panel only on request. `src/data/guide.json` contains six categories and 22 questions, each with an ID, category, question, short/detailed answers, icon, project references, navigation action and suggested followups. Answers are available immediately; visual motion never delays screen-reader content. Visitors can go back, restart, search the verified answers, open related projects or jump to a section. Resume messaging follows the approval flag and contact actions use the existing verified links. Escape and focus restoration are tested, including the nested resume dialog.

## Assets and fallbacks

- All six project scenes are HTML/CSS conceptual mockups, explicitly labelled. Original client screenshots and public project repositories were not supplied.
- The existing enhanced portrait is reused unchanged. No new image generation was required.
- CSS perspective and Motion provide the requested depth without WebGL, a 3D model download or additional runtime dependencies.
- Search is a local search of prepared answers, not unrestricted AI chat. Unknown topics do not produce invented claims.
- Contact still opens a draft in the visitor's email application; it does not send through a backend.
- The updated two-page resume remains a private review draft until the owner approves a final PDF.

During validation, OneDrive marked generated `.next` directories as reparse points, causing Next's cleanup to fail. An earlier generated cache was preserved as `.next-previous-v2/`, which is ignored. The supported `cleanDistDir` configuration now preserves the cache specifically for Windows builds inside a OneDrive folder. Builds elsewhere retain normal cleanup. This can retain unused hashed assets locally; use a fresh checkout for a clean release build. Cache directories are not source files or deployment deliverables. Only `out/` belongs on a static host.

See `VALIDATION.md` for observed checks and `CONTENT-REVIEW.md` for evidence boundaries.
