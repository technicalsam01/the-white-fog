# THE WHITE FOG — Blueprint

## 1. Reference research (hushdubai.com, studied 2026-12-07)

| Observation | How HUSH does it | How THE WHITE FOG translates it |
| --- | --- | --- |
| Hero logotype cracks, shatters into dust/smoke on scroll | Scroll-scrubbed pre-rendered video (blob `<video>`s) + `#smoke` canvas | Live DOM typography: letters are **pressed** (scaleY crush from a descending hairline), then **break and fall** with per-letter physics, emitting deterministic, scroll-reversible dust particles on a 2D canvas. No video weight. |
| Ambient smoke everywhere | Fixed `#smoke` canvas + `#fluid` cursor canvas | One fixed WebGL fog layer (domain-warped fBm shader) rendered at 0.35–0.5× resolution, overlaid on content with alpha; cursor **parts** the fog. Density / whiteout / burgundy tint are driven per-section by a tiny atmosphere store. |
| Scene curtain between chapters | `#veil` canvas | The fog itself **whites out** at the end of the hero and clears to reveal the next scene. |
| Line-sliced headline reveals ("DISCOVER") | Masked line slices | GSAP SplitText `mask: "lines"` reveals + scroll-scrubbed word illumination in the manifesto. |
| Pinned chapters with media panels | Sticky chapters | Two pins only: hero (crush) and signature (exploded sculpture). Everything else scrolls naturally — no excessive scroll-jacking. |
| Easing | Two curves only: `(.23,1,.32,1)` and `(.77,0,.175,1)` | Same discipline: `expo.out` for entrances, `power3.inOut` for transitions, `power2.in` for gravity. Defined once in `src/config/motion.ts`. |
| Glass nav pill, wine CTA pill, small glass WhatsApp chip, giant ghost wordmark in footer | CSS | Glass reserved for exactly three surfaces: nav pill, enquiry panel/launcher, visit card. Ghost outlined wordmark in footer. |
| Fonts | Big Shoulders Display/Text + Geist | Big Shoulders (variable `opsz` axis = Display/Text in one file) + Instrument Serif (editorial italics) + Manrope (body). |

## 2. Story sequence

1. **Loader** — monogram + counter tied to `document.fonts.ready`; ≤1.6 s; skippable; skipped on repeat visit / reduced motion.
2. **Hero — "Enter the fog"** — *the* (serif italic) / **WHITE** (letters rise through masks) / **FOG** (letters fall from above and settle with an impact squash). A graded candle-lit lounge photograph sits behind the type, drifts on scroll and dissolves into the whiteout. Scroll: press → crush → letters fall → dust → whiteout → clears to a single serif line.
3. **Signature — "Anatomy of Quiet"** — legal-gated. Gate closed (default): abstract obsidian monolith (Three.js). Gate open / local legal preview: layered transparent renders of one hookah model explode along a central axis with connector lines and labels, then reassemble (`src/components/signature/ExplodedView.tsx`).
4. **Manifesto** — scroll-scrubbed word illumination; editorial velvet-doorway photograph (mask reveal + parallax) beside the three principles.
5. **Gallery** — one aligned six-card grid with clip reveals. Client photography (`business.gallery`) fills it when supplied; otherwise labelled placeholders (the photographer's shot list). Product photographs are legal-gated.
6. **Visit** — interactive dark map of Jaipur (MapLibre GL + OpenFreeMap/OpenStreetMap, lazy-loaded, city-centre pin until the store address is verified; the coordinate graphic is its fallback); address / hours / directions from config; disabled states when missing.
7. **Contact** — dark smoked-glass WhatsApp enquiry panel; user composes their own message; disabled until a verified number is configured.
8. **Footer** — ghost wordmark, navigation, legal links, compliance statement.

## 3. Legal gates (`src/config/legal.ts`)

- `productVisualization` — exploded hookah render (or product GLB) in the signature section. **Off.** Abstract sculpture is shown.
- `productImagery` — hookah product photographs in the gallery. **Off.**
- Gated files live in `legal-review/` (outside `public/`) and are served only by `src/app/legal-review/[...path]/route.ts`, which returns 404 unless the gate is open. Local review: `NEXT_PUBLIC_LEGAL_PREVIEW=1 npm run dev` (forced off in production builds); pages show a "Legal preview — not for publication" badge.
- `categoryMentions` — naming the product category in public copy. **Off.** Copy stays brand-level.
- No ordering, catalogue, checkout or pre-filled promotional WhatsApp messages exist anywhere.

## 4. Performance strategy

- Server components by default; client islands: loader, hero, nav, atmosphere, manifesto, signature, gallery motion, contact.
- `three` is dynamically imported only when the signature section is within ~1 viewport; `maplibre-gl` likewise only when the Visit section is.
- WebGL loops pause when hidden (IntersectionObserver + `visibilitychange`).
- Mobile: lower render scale, fewer fBm octaves, fewer particles, DPR ≤ 1.
- `prefers-reduced-motion`: no pins, no scrubs, static fog frame, content fully visible.
