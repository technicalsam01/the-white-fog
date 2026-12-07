# Image credits & licensing

All images were downloaded once, re-encoded locally (max 2400 px, JPEG q80 mozjpeg, metadata stripped) and are served from this project. **Nothing is hotlinked.**

Licence checks were made on each photo page on **2026-12-07**. Licence terms can change; keep this file with the project as the record of what was checked and when.

## Licences in use

| Licence | Commercial use | Attribution | Main restrictions |
|---|---|---|---|
| [Unsplash License](https://unsplash.com/license) | Free | Not required (we credit anyway) | You may not sell unaltered copies, or compile the photos into a competing image service. No model or property releases are provided. |
| [Pexels License](https://www.pexels.com/license/) | Free | Not required (we credit anyway) | You may not sell unaltered copies, imply endorsement by people or brands shown, or redistribute the photos as-is on other stock platforms. No releases are provided. |

> **Important:** both licences cover copyright only. They do **not** clear trademarks, products, places or people shown in a photo. A lawyer must review the product photographs (below) before publication.

## Public mood photography — `public/images/`

These photographs are **not** of The White Fog. On the page they are labelled as mood or reference photography, and credited in place.

| File | Used in | Title on source | Creator | Source | Licence |
|---|---|---|---|---|---|
| `atmosphere/candlelit-lounge.jpg` (2400×1600) | Hero background | Dimly lit bar with tables, chairs, and glowing candles | Yanhao Fang (@alamanga) | [Unsplash](https://unsplash.com/photos/dimly-lit-bar-with-tables-chairs-and-glowing-candles-K_mH8Pdt_lY) | Unsplash License |
| `story/velvet-doorway.jpg` (1600×2400) | Story / Manifesto | A velvet curtain hangs beside glass doors | atelierbyvineeth | [Unsplash](https://unsplash.com/photos/a-velvet-curtain-hangs-beside-glass-doors-cMT-u75jwAs) | Unsplash License |
| `atmosphere/hazy-ridges.jpg` (2400×1350) | Hero closing line ("Some things are better felt than seen."), heavily graded | Green mountains under white sky during daytime | Hardik P (@kidrahandco) | [Unsplash](https://unsplash.com/photos/green-mountains-under-white-sky-during-daytime-JlMs-k1nuHM) | Unsplash License (not Unsplash+), confirmed on the photo page |
| `gallery/velvet-folds.jpg` (2400×1800) | Gallery, frame 1 (wide) | Red textile | Nikola Bikar (@karbi) | [Unsplash](https://unsplash.com/photos/red-textile-BTxwgNaEwHc) | Unsplash License |
| `gallery/palace-arch-light.jpg` (1601×2400) | Gallery, frame 2 | Black and brown building (Amber Palace, Jaipur) | Annie Spratt (@anniespratt) | [Unsplash](https://unsplash.com/photos/black-and-brown-building-ZbQ42sexvGQ) | Unsplash License |
| `gallery/fog-lamps.jpg` (1606×2400) | Gallery, frame 3 | White light on road during night time | Danila Perevoshchikov (@danielspase) | [Unsplash](https://unsplash.com/photos/white-light-on-road-during-night-time-y4EkDeDEoSE) | Unsplash License |
| `gallery/hawa-mahal-night.jpg` (1600×2400) | Gallery, frame 4 | Palace at night (Hawa Mahal, Jaipur) | Kirti Kalla (@kirtikalla) | [Unsplash](https://unsplash.com/photos/palace-at-night-JRhvllDBhzs) | Unsplash License |
| `gallery/brass-disc.jpg` (2400×1600) | Gallery, frame 5 | A hand holding a polished gold sphere against a dark background | Spencer Liao (@spencerliao) | [Unsplash](https://unsplash.com/photos/hand-holding-polished-gold-sphere-KJeQKbxPw2U) | Unsplash License |
| `gallery/jaipur-dome-night.jpg` (1600×2400) | Gallery, frame 6 | A large tower with a dome at night (Choti Chopad, Jaipur) | Pari Jain (@pmjain) | [Unsplash](https://unsplash.com/photos/a-large-tower-with-a-dome-at-night-jOk3d_FkpqE) | Unsplash License |

Config: `src/config/imagery.ts` (static imports, so width, height and blur placeholders are automatic).

Removed from the Gallery on 2026-12-07: the five non-product mood frames (`gallery/spiral-staircase.jpg` by Bruno BD, `gallery/narrow-room.jpg` by Yanhao Fang, `gallery/brass-still-life.jpg` and `gallery/ring-of-fire.jpg` by Alexandr Popadin, `gallery/crystal-glass.jpg` by Nastia Petruk, all Unsplash). Nothing else imported them, so the files were deleted.

## Gallery — how the grid is filled

The Gallery is one aligned grid of six cards (`src/components/gallery/FrameGrid.tsx`). It is filled from one of three sources:
1. **Client photography** (`business.gallery`) always wins.
2. Otherwise, when `canRender(legalGates.productImagery)` is true, the **legally gated photographs** below, fetched at runtime from the gated route.
3. Otherwise, the six licensed mood photographs above (non-product: velvet, Jaipur architecture at night, fog, brass), labelled “Mood references · not our store”. No product photos and no product wording.

Added on 2026-12-07 so the public Gallery is not empty while the product-imagery gate is closed. Rejected while choosing: the Green (Vatika) Gate, Jaipur (`Sqk8stmmxG4`) and a dark arched corridor (`kURRUeKJZ7I`), because they show a deity statue and a shrine interior, which is inappropriate for this brand.

## Legally gated product photography — `legal-review/photography/`

These files are **not** in `public/`. They are served only when `legalGates.productImagery` is approved, or in local legal preview. Their titles, alt text and credits live in `legal-review/photography/manifest.json`, so none of that text ships in the public JS bundle (checked in a production build on 2026-12-07).

> **Deployment note:** `legal-review/` is read from disk at request time. On `next start` this works as-is. On serverless hosts, include the folder in the function bundle (e.g. `outputFileTracingIncludes`) **only after** legal approval.

The Gallery shows **six photographs, each of a different subject and from a different shoot**. Each licence was confirmed on its photo page on **2026-12-07**: "Free to use under the Unsplash License" on Unsplash (neither is Unsplash+), and "License: Free" on Pexels. Each file was downloaded once, re-encoded with sharp (longest edge at most 2400 px, sRGB JPEG at q80 with mozjpeg) and stripped of all metadata (no EXIF, XMP or ICC).

| # | File | Subject | Title on source | Creator | Source | Licence |
|---|---|---|---|---|---|---|
| 1 | `bowl-smoke-foil.jpg` (2400×1600) | Smoke rising from a foil-wrapped bowl, low warm light | A dark room with smoke coming out of a vase | Luciano Oliveira | [Unsplash](https://unsplash.com/photos/a-dark-room-with-smoke-coming-out-of-a-vase-iLXgS_QdDoM) | Unsplash License |
| 2 | `hookah-lounge-smoke.jpg` (1600×2400) | Whole brass and glass hookah in a dim, smoky lounge | Atmospheric Hookah Lounge with Smoky Ambiance | Yaşar Başkurt | [Pexels](https://www.pexels.com/photo/atmospheric-hookah-lounge-with-smoky-ambiance-31711058/) | Pexels License |
| 3 | `hookah-bar-pendants.jpg` (1602×2400) | A row of hookahs on a bar under a pendant lamp | Water Pipes on Bar Counter | Pavel Danilyuk | [Pexels](https://www.pexels.com/photo/water-pipes-on-bar-counter-7518748/) | Pexels License |
| 4 | `charcoal-cubes-glow.jpg` (1600×2400) | Charcoal cubes, close, glowing | Close Up Shot of Hot Charcoal | Annisa Nuriddar | [Pexels](https://www.pexels.com/photo/close-up-shot-of-hot-charcoal-9461920/) | Pexels License |
| 5 | `coal-on-foil.jpg` (1600×2400) | Lit coals on a foil-covered bowl, dark room | Glowing red hookah coals on bowl | EMD Optics | [Unsplash](https://unsplash.com/photos/glowing-red-hookah-coals-on-bowl-CBixRT-ikSE) | Unsplash License |
| 6 | `tongs-coal-dim.jpg` (1920×2400) | Tongs placing a coal on the heat manager | Close-Up of Burning Hookah Charcoal in Dim Light | Hanifi Sarıkaya | [Pexels](https://www.pexels.com/photo/close-up-of-burning-hookah-charcoal-in-dim-light-30694808/) | Pexels License |

Notes on the set:
- **Retained:** slot 5 (`coal-on-foil.jpg`) is the only photo kept from the previous set. Its licence was re-confirmed on 2026-12-07, and no other licensed photo of coals on foil was found that is dark and unbranded. The file on disk is unchanged.
- **Same photographers, different shoots:** slot 1 is by the photographer of the retired `bowl-smoke.jpg`, slot 2 by the photographer of the retired `hookah-lounge-brass.jpg`, and slot 3 by the photographer of the retired `hookah-bar-row.jpg`. Each retired photo was removed from the set, so no shoot appears twice in the grid.
- **People:** slot 2 has one person in the background, seen from behind and not identifiable, not shown smoking. No other photo shows a person; slot 6 shows only the tongs.
- **Download route:** the Unsplash file was fetched from Unsplash's own image CDN at 2400 px, because the `/download` endpoint was rate-limiting (HTTP 429). Pexels files came from each page's "Free download" link. Nothing is hotlinked.

Retired from the gated set on 2026-12-07 (removed from the folder during the hand-over clean-up; listed here for the record):
- `tongs-and-coal.jpg` (Unsplash `O-a1Af87lpo`): reported as returning 404, so its licence can't be relied on. Replaced. (The page did load here on 2026-12-07, but it was replaced as instructed.)
- `hookah-lounge-brass.jpg` (Pexels `31711052`), `hookah-bar-row.jpg` (Pexels `7518765`), `coal-cubes-close.jpg` (Unsplash `JzxOS6RcnJ0`), `bowl-smoke.jpg` (Unsplash `Qq2QfLpFMhQ`): replaced by the new set above.
- Earlier: `hookah-velvet.jpg` (Unsplash `OUGqm1DjYIc`), `hookah-row.jpg` (Pexels `7518749`), and the three original renders of this site's model (`hookah-render-three-quarter.jpg`, `hookah-render-coal.jpg`, `hookah-render-room.jpg`). The renders can be re-created with `render-model.html?mode=stills&shot=threequarter|coal|room`.

## Exploded-view renders — `legal-review/exploded-view/`

- **Provenance:** an original procedural 3D model, built in three.js for this project. It is one model, rendered with one camera and one lighting set-up. No stock parts are used and no third-party model licence applies. Blender was not available, so three.js was used instead.
- **Source:** `legal-review/exploded-view/source/render-model.html`, which writes one PNG per part plus `manifest.json`. To re-render:
  1. Put the HTML in a folder as `index.html`.
  2. Symlink `three` to `node_modules/three` and create an empty `out/` folder.
  3. Run `python3 render_server.py <folder> 4173` and open `http://127.0.0.1:4173`.
- **Masters:** lossless PNGs in `source/`, 1400×2400 RGBA each. `stem-upper.png` and `downstem.png` are `stem.png` split at y = 1560 px, so the glass base can tint the downstem.
- **Delivery files:** WebP with full-quality alpha, 8–69 KB each: `assembled`, `base`, `downstem`, `stem`, `hose`, `mouthpiece`, `tray`, `bowl`, `lid`, `coal`, `coal-glow`.
- **Stacking:** every layer is a full transparent frame. Stacking them in `manifest.parts` order reproduces `assembled.webp`; this was checked by compositing.
- **Manifest:** `manifest.json` holds the central axis, the label anchors and edges, and the joint points, all normalised to 0–1.
- **Coal and atmosphere:** `?mode=effects` renders `coal.webp` (three charcoal cubes on the heat manager, occluded by the lid) and `coal-glow.webp` (only the lit cracks), in the same frame as the other layers. Both move with the lid. It also writes `effects.json`, which is merged into `manifest.json` as `effects`: emitter points for the coal (`embers`), the vent, the bowl and the mouthpiece tip, plus `unit`, the size of one model unit as a fraction of the frame height. The two coal layers are declared in the manifest's `extraLayers` (which part they move with, and which one is the glow), so their names stay out of the public JS bundle. The live ember, flame and smoke overlay (`src/components/signature/atmosphereFx.ts`) is drawn in the browser from those points. `assembled.webp` does not include the coal. With the coal group hidden, the harness reproduces the existing part layers (checked on 2026-12-07: alpha identical, about 64 dB PSNR on colour).
- **Rendering stills:** the browser pane's GPU dropped the WebGL context on large stills, so they were rendered with local headless Chrome (an isolated temporary profile with SwiftShader software WebGL) against the same harness: `"Google Chrome" --headless=new --use-angle=swiftshader --enable-unsafe-swiftshader --virtual-time-budget=240000 --dump-dom "http://127.0.0.1:<port>/?mode=stills&shot=<shot>"`.
- **Replacing the model:** to use a different model (for example a client-approved Blender render), export the same full-frame layers with the same names and update `manifest.json`. No code changes are needed.

## Sources reviewed and not used

| Source | Reason |
|---|---|
| Pixabay ("hookah") | Results were dominated by paid iStock placements and by images of people smoking. Nothing passed the brief, which excludes consumption, AI-looking and generic images. |
| Wikimedia Commons ("hookah") | Mostly documentary photos under CC BY-SA, which would require share-alike attribution on a commercial site. They also didn't match the art direction. |
| Unsplash `6uCyTYZMoYg` | Near-duplicate of the `crystal-glass` mood frame (since removed). |
| Unsplash `O-a1Af87lpo` | Reported as returning 404, so its licence cannot be relied on. Retired. |
| Several neon / branded / beach / colourful hookah shots | Visible brand marks, off-palette, or promotional in tone. |
| Unsplash `Ke6eNtGG018` | Burning coals tagged as smoking; it depicts consumption. |
| Unsplash `iUhNMzJnJSI` | Dark hookah with smoke, but its metalwork is dark, not brass, and the photo is titled "a fire extinguisher on fire". Slot 2 fits the brief better. |
| Unsplash `Sw7dClRfLk0` | Brass hookah in a warm bar, but a box with a readable spirits brand and price sits beside it. |
| Pexels `31711052` | Same shoot as slot 2 (`31711058`). Only one is used. |
| Unsplash `xTdoHoXFhNs` | Tongs over a foil bowl, but the source title calls the object a marshmallow, so an honest alt couldn't be written. |
| Unsplash `nawaKdBv75c` | Warm, candle-lit hookah, but the smoke pools around the base rather than rising from the bowl, and the bowl is dressed with fruit. |
| Pexels `30562747` | Coals on a bowl, but by the same photographer as slot 6, with what looks like the same bowl and set-up. Not used, to avoid repeating a shoot. |
| Pexels `30694805` | Same shoot as slot 6. |
| Pexels `9461907` | Same shoot as slot 4. |
| Pexels `7518765`, `7518749` | Same shoot as slot 3. |
| Unsplash `GVFionqSmMk` | Considered for the hero closing line. It shows Udaipur (Lake Pichola), so it would misrepresent Jaipur. |
| Pexels `31346731`, `31346733` | Lounge interiors where the hookah is small or hard to read. |
| Unsplash `YNlp3n4qtxE`, `Qq2QfLpFMhQ` and other frames from the same shop | Same shoot as slot 1. |
| Pexels `34547259` | Grill briquettes, not the subject. |
| Neon-lit, branded and people-centred results (Unsplash and Pexels "hookah", "hookahs", "hookah lounge", "hookah coal", "hookah tongs", "hookah foil", "hookah charcoal", "shisha", "shisha coal", "hookah smoke", "brass hookah") | Off-palette, visible brands, or focused on consumption. |

## Still needed from the client

- Authentic, rights-cleared photography of the store: storefront, interior, the bar, material detail, light study and night exterior (six frames, in that order). They go in `business.gallery` in `src/config/business.ts` and automatically replace both the gated photographs and the placeholders.
- If product photography is ever approved: the client's own product shots, with property releases, instead of stock.
