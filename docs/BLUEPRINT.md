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
2. **Hero** — *the* (serif italic) / **WHITE** (letters rise through masks) / **FOG** (letters fall from above and settle with an impact squash). A graded photograph of smoke beside a hookah bowl sits behind the type, drifts on scroll and dissolves into the whiteout. Scroll: press → crush → letters fall → dust → whiteout → clears to a single serif line.
3. **Signature — "Anatomy of Quiet"** — layered transparent renders of one hookah model explode along a central axis with connector lines and labels, then reassemble (`src/components/signature/ExplodedView.tsx`, files in `public/renders/hookah/`). Coal and coal-glow layers ride with the heat manager; a Canvas 2D overlay (`atmosphereFx.ts`) adds embers, flame and smoke.
4. **About the store** — scroll-scrubbed word illumination; a photograph of hookahs (mask reveal + parallax) beside three points: hookahs, accessories, advice.
5. **Collection** — one aligned six-card grid with clip reveals: Hookahs, Hookah charcoal, Bowls & HMDs, Hoses & mouthpieces, Glass bases, Accessories. Each card shows a representative stock photo until a client product photograph (`business.gallery`, same order) replaces it. No flavours (COTPA s.5).
5b. **Gallery** — four representative hookah photographs (charcoal, coal on the bowl, tongs, a brass hookah) with credits.
6. **Visit** — interactive dark map (MapLibre GL + OpenFreeMap/OpenStreetMap, lazy-loaded) with the store pin from the Google listing; the coordinate graphic is its fallback. Address, hours, phone and directions from config.
7. **Contact** — dark smoked-glass WhatsApp enquiry panel; the visitor composes their own message.
8. **Footer** — ghost wordmark, navigation, legal links, compliance statement.

## 3. Content rules

See `docs/CONTENT-RULES.md`. Hookah devices, accessories and the render's coal / flame / smoke visuals are shown; tobacco and flavours, hookah-bar service and e-hookahs are not, each for a specific rule listed there. No ordering, catalogue, checkout or pre-filled promotional WhatsApp messages exist anywhere.

## 4. Performance strategy

- Server components by default; client islands: loader, hero, nav, atmosphere, manifesto, signature, collection motion, contact.
- `maplibre-gl` is dynamically imported only when the Visit section is within ~1 viewport.
- WebGL loops pause when hidden (IntersectionObserver + `visibilitychange`).
- Mobile: lower render scale, fewer fBm octaves, fewer particles, DPR ≤ 1.
- `prefers-reduced-motion`: no pins, no scrubs, static fog frame, content fully visible.
