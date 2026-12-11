# Portrait and visual assets

Generated with the built-in imagegen tool, using the supplied photograph as the edit target. No API key or CLI fallback was used. The user's loose-hair correction was applied in a second edit.

## Saved deliverables

- `output/imagegen/sowndharya-free-hair.png`: original enhanced loose-hair portrait retained as the edit source, 1086×1448 pixels.
- `output/imagegen/sowndharya-portrait-retouched.png`: previous forehead-retouch version, retained privately.
- `output/imagegen/sowndharya-portrait-natural.png`: current 1086×1448 transparent master, with a cleaner photographic face and corrected smile rendering. The small black bindi remains; the white sandalwood mark remains removed.
- `public/images/sowndharya-hero.webp`: 1086×1448, alpha preserved, approximately 288 KB, quality 94; retains the native detail of the current master.
- `output/imagegen/sowndharya-about-retired.webp`: former 840×1120 About portrait, retained privately. The owner requested one on-page portrait; the About photo and arch have been removed. Person structured data now uses the hero asset.
- `public/og.png`: 1200×630 code-designed social composition using the final portrait.
- `public/icon.svg`: custom SS geometric monogram with code-inspired corner brackets.

The generated portrait is labelled as AI-enhanced in alt text. The original photograph has not been overwritten. WebP copies are resized and encoded for delivery; they do not change the generated facial appearance. Project previews are code-native conceptual UI artwork, not AI-generated screenshots or actual client assets.

## Initial generation prompt

The current restoration prompt is recorded below. Earlier prompts are retained as provenance only. Full-resolution masters and review artifacts are excluded from Git; the public WebP assets are included.

Use case: identity-preserve. Edit target: the supplied photograph of Sowndharya. Create a premium AI-enhanced professional half-body portrait for her personal technology portfolio, rendered in sophisticated semi-realistic 3D editorial style, still closely resembling the real woman. Preserve her exact recognizable facial structure, natural medium brown skin tone, eyes, large clear/silver glasses, dark neatly tied hair, small bindi, natural friendly smile and age. Elegant dark navy blazer over a simple light neutral top, natural proportions, facing camera, shoulders and upper torso visible, no hands needed. Refined soft studio key lighting and subtle electric-blue rim light. Clean high-detail face, no plastic skin, no exaggerated cartoon proportions, no skin lightening, no change of identity. Portrait orientation, centered with generous space around hair and shoulders, head fully in frame, waist at bottom. Isolate on a genuinely transparent background, no text, no watermark, no props. This will be the consistent hero and cropped portrait identity.

## Final hairstyle edit prompt

Use case: identity-preserve. Edit the professional portrait just generated of Sowndharya; the input is the edit target. Change only the hairstyle: her naturally dark black hair must now be worn DOWN, loose and free, smooth with soft natural waves, flowing over both shoulders to chest length, with a gentle side part. NOT tied back, NOT a ponytail, NOT a bun. Keep the entire exact face, natural brown skin tone, clear silver glasses, friendly smile, bindi and forehead mark, earrings, age, navy tailored blazer, cream top, framing and refined lighting UNCHANGED. Keep sophisticated semi-realistic professional editorial treatment and soft blue rim light. Portrait orientation, fully visible head with space above it, half-body centered. Preserve actual transparent background. No new text, no watermark, no props. This is the final hero identity portrait for her portfolio.

## Forehead retouch — 10 December 2026

The owner subsequently requested removal of the sandalwood mark. This overrides the earlier prompt's instruction to preserve that mark. Mode: built-in image generation/editing tool; no API/CLI fallback. The output was visually inspected, copied into the workspace, and confirmed to have non-opaque alpha. Both public portrait variants and the social preview were regenerated. The original enhanced image remains available separately.

Final edit prompt:

Use case: precise-object-edit / identity-preserve. Edit target: the supplied transparent professional portrait of Sowndharya with loose black hair, glasses, navy blazer and cream top. Make one very small retouch only: remove the horizontal white sandalwood mark high on the forehead above the small black bindi, restoring natural unmarked skin that seamlessly matches the surrounding forehead texture, tone and lighting. KEEP THE SMALL BLACK BINDI unchanged. Preserve her exact identity, facial structure, skin tone, beauty marks, glasses, eyes, smile, teeth, hair, ears, earrings, clothing, pose, framing, lighting, blue rim light, image dimensions and transparent cutout edges. Do not beautify or otherwise redraw the face. Do not change or remove anything except that white forehead mark. Preserve a genuinely transparent alpha background. No new text, no watermark.

The compact launcher now uses Lucide's vector chat-bubble icon in a 48 px desktop / 44 px mobile button. The larger CSS robot remains inside the guide panel. The header now uses the same self-hosted Instrument Serif as the personal-name typography; Space Grotesk remains the body face.


## V3 SS identity and project concepts

The later chat instruction replaces YSS with **SS**. `src/data/brand.json` is the single source for two custom curved S paths and code-inspired corner brackets. The shared curves represent design and connected work; the frame references software development. The accompanying **Design / Develop / Lead** signature states the design, development and project-management roles explicitly. No existing company mark was used as a source.

`public/brand/` contains `ss-primary.svg`, `ss-compact.svg`, `ss-light.svg`, `ss-dark.svg`, `ss-monochrome.svg` and `ss-animated.svg`. The inline mark uses the same geometry. `public/icon.svg` and `public/og.png` are updated. `output/preview/ss-logo-preview.png` shows both themes. Run `node scripts/create-brand.mjs` to regenerate SVG assets. The animated SVG has a one-time reveal and a reduced-motion fallback.

The four added interface scenes are original HTML/CSS/SVG concepts in `commerce-visuals.tsx`: apparel forms for Ghoster, fictional publication covers for Victory Educational, fictional order references for DBS Agencies, and generic product packaging for New Gen bio science. None is a production screenshot or real product/customer record. No new bitmap image generation, stock images or third-party logos were required.

## Current portrait restoration

Mode: built-in imagegen editing, not the CLI. The first clarity pass retained too much of the prior synthetic texture; the second pass was selected. The original photograph supplied the identity and natural-smile reference. The selected output was visually inspected, copied into the workspace, and encoded as the public WebP assets with alpha transparency checked. The site disables portrait parallax to avoid subpixel softness. The social image was regenerated and its Development / Design / Direction tag removed. The hero technology bubbles and floating Jump to navigation were removed from the rendered application.

Final prompt:

Photographic restoration, identity-preserve edit. Image 1 is the current transparent portrait to improve; image 2 is the real original face and smile reference. The current generated face has artificial etched crosshatching over the skin and warped shiny triangular white dental artifacts. RE-RENDER the FACE AND SMILE naturally from the real photograph in image 2; do not preserve defective pixels in the teeth or synthetic scratch texture from image 1. Use the real woman's natural tooth alignment, modest gentle smile, eye shape and face proportions from image 2. Teeth should be a coherent natural upper row with softly defined boundaries, not separate oversized blocks or tiny glowing shards; no floating bright spots, unnatural protrusions, dark smudges, added teeth or overly white veneers. Skin should look like an actual high-quality studio photograph with natural soft pores, not painterly strokes, scribbled wrinkles or crosshatched lines. Keep her identity recognizable, medium brown skin, black bindi and beauty mark, clear silver glasses and gold stud earrings. Keep the loose long dark wavy hairstyle, navy blazer and cream top, frontal pose and exact half-body crop from image 1; do not copy the tied hair or pale shirt from image 2. No white sandalwood mark on the forehead. Crisp detailed hair, natural facial sharpness, clean photographic quality. Preserve genuinely transparent background and original composition. No text, no graphics, no added objects.
