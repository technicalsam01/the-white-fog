# Image credits & licensing

All images were downloaded once, re-encoded locally (max 2400 px, JPEG q80 mozjpeg, metadata stripped) and are served from this project. **Nothing is hotlinked.**

Licence checks were made on each photo page on **2026-12-07**. Licence terms can change; keep this file with the project as the record of what was checked and when.

## Licences in use

| Licence | Commercial use | Attribution | Main restrictions |
|---|---|---|---|
| [Unsplash License](https://unsplash.com/license) | Free | Not required (we credit anyway) | You may not sell unaltered copies, or compile the photos into a competing image service. No model or property releases are provided. |
| [Pexels License](https://www.pexels.com/license/) | Free | Not required (we credit anyway) | You may not sell unaltered copies, imply endorsement by people or brands shown, or redistribute the photos as-is on other stock platforms. No releases are provided. |

> **Important:** both licences cover copyright only. They do **not** clear trademarks, products, places or people shown in a photo. Photographs of hookahs show generic, unbranded products.

## Other public photography — `public/images/atmosphere/`

Not of The White Fog.

| File | Used in | Title on source | Creator | Source | Licence |
|---|---|---|---|---|---|
| `atmosphere/hazy-ridges.jpg` (2400×1350) | Hero closing line, heavily graded | Green mountains under white sky during daytime | Hardik P (@kidrahandco) | [Unsplash](https://unsplash.com/photos/green-mountains-under-white-sky-during-daytime-JlMs-k1nuHM) | Unsplash License (not Unsplash+), confirmed on the photo page |

Config: `src/config/imagery.ts` (static imports, so width, height and blur placeholders are automatic).

Removed from the Gallery on 2026-12-07: the five non-product mood frames (`gallery/spiral-staircase.jpg` by Bruno BD, `gallery/narrow-room.jpg` by Yanhao Fang, `gallery/brass-still-life.jpg` and `gallery/ring-of-fire.jpg` by Alexandr Popadin, `gallery/crystal-glass.jpg` by Nastia Petruk, all Unsplash). Nothing else imported them, so the files were deleted.

## Collection — how the grid is filled

The Collection is one aligned grid of six cards (`src/components/gallery/FrameGrid.tsx`): Hookahs, Hookah charcoal, Bowls & HMDs, Hoses & mouthpieces, Glass bases, Accessories (`collection` in `src/config/imagery.ts`). Flavours are left out on purpose: see `docs/CONTENT-RULES.md` (COTPA s.5).
1. **Client product photography** (`business.gallery`, same order) replaces the stock photo in its card.
2. Otherwise each card shows a representative stock photo from `public/images/collection/` (**not** of The White Fog or its stock), labelled "Representative photos" on the page. Re-encoded with sharp (max 2400 px, sRGB, JPEG q80, metadata stripped). Licences confirmed on each photo page on **2026-12-08**: "Free to use under the Unsplash License" (Unsplash) and "License: Free" (Pexels).

| File | Card | Creator | Source |
|---|---|---|---|
| `collection/hookahs.jpg` | Hookahs | Alex Muzenhardt | [Unsplash 3bloh6bFO_w](https://unsplash.com/photos/collection-of-ornate-hookahs-for-sale-3bloh6bFO_w) |
| `collection/charcoal.jpg` | Hookah charcoal | Leon Kohle | [Pexels 12568621](https://www.pexels.com/photo/charcoal-on-a-metal-plate-12568621/) |
| `collection/bowls-hmds.jpg` | Bowls & HMDs | Cachimberos Spain | [Pexels 21243829](https://www.pexels.com/photo/aluminum-foil-wrapped-on-shisha-21243829/) |
| `collection/hoses-mouthpieces.jpg` | Hoses & mouthpieces | Awesome Sauce Creative | [Unsplash _ynhWwRBKXk](https://unsplash.com/photos/green-and-gray-hookah-_ynhWwRBKXk) |
| `collection/glass-bases.jpg` | Glass bases | Pavel Danilyuk | [Pexels 7518749](https://www.pexels.com/photo/a-selection-of-hookahs-7518749/) |
| `collection/accessories.jpg` | Accessories | Sergei Starostin | [Pexels 28834323](https://www.pexels.com/photo/glowing-charcoal-in-metal-holder-close-up-28834323/) |

Removed on 2026-12-08: the six render cut-outs (`collection/{hookahs,bowls,hoses,mouthpieces,glass-bases,stems}.webp`) that filled the cards until then.

Removed on 2026-12-08: the six Jaipur mood photographs that filled the Gallery from 2026-12-07 (`gallery/velvet-folds.jpg`, `palace-arch-light.jpg`, `fog-lamps.jpg`, `hawa-mahal-night.jpg`, `brass-disc.jpg`, `jaipur-dome-night.jpg`), on the client's instruction that the site should not read as a Jaipur mood board.

## Hookah photography — `public/images/hookah/`

Representative stock photos, **not** of The White Fog or its stock, until the client supplies its own product photos. Restored to the site on 2026-12-08 at the client's direction (they were previously kept in `legal-review/photography/`, which still holds the originals). Licences re-confirmed on each photo page on **2026-12-08**: "Free to use under the Unsplash License" (Unsplash) and "License: Free" (Pexels).

| File | Used in |
|---|---|
| `bowl-smoke-foil.jpg` | Hero background (graded) |
| `hookah-bar-pendants.jpg` | About the store, beside the paragraph (credited in the caption) |
| `hookah-lounge-smoke.jpg`, `charcoal-cubes-glow.jpg`, `coal-on-foil.jpg`, `tongs-coal-dim.jpg` | Gallery, in that order (credited under each card) |

Source record:


The set holds **six photographs, each of a different subject and from a different shoot**. Each licence was first confirmed on its photo page on **2026-12-07**: "Free to use under the Unsplash License" on Unsplash (neither is Unsplash+), and "License: Free" on Pexels. Each file was downloaded once, re-encoded with sharp (longest edge at most 2400 px, sRGB JPEG at q80 with mozjpeg) and stripped of all metadata (no EXIF, XMP or ICC).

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

## Exploded-view renders — `public/renders/hookah/` (published) and `legal-review/exploded-view/` (source)

- **Provenance:** an original procedural 3D model, built in three.js for this project. It is one model, rendered with one camera and one lighting set-up. No stock parts are used and no third-party model licence applies. Blender was not available, so three.js was used instead.
- **Source:** `legal-review/exploded-view/source/render-model.html`, which writes one PNG per part plus `manifest.json`. To re-render:
  1. Put the HTML in a folder as `index.html`.
  2. Install three.js temporarily (`npm i --no-save three@0.187`; the site no longer depends on it), symlink `three` to `node_modules/three` and create an empty `out/` folder.
  3. Run `python3 render_server.py <folder> 4173` and open `http://127.0.0.1:4173`.
- **Masters:** lossless PNGs in `source/`, 1400×2400 RGBA each. `stem-upper.png` and `downstem.png` are `stem.png` split at y = 1560 px, so the glass base can tint the downstem.
- **Delivery files:** WebP with full-quality alpha, 8–69 KB each. Published in `public/renders/hookah/`: `base`, `downstem`, `stem`, `hose`, `mouthpiece`, `tray`, `bowl`, `lid`, `coal`, `coal-glow` and `manifest.json`. `assembled.webp` stays with the sources in `legal-review/exploded-view/` (the Collection tiles were cut from it until 2026-12-08).
- **Stacking:** every layer is a full transparent frame. Stacking them in `manifest.parts` order reproduces `assembled.webp`; this was checked by compositing.
- **Manifest:** `manifest.json` holds the central axis, the label anchors and edges, and the joint points, all normalised to 0–1.
- **Coal and atmosphere:** `?mode=effects` renders `coal.webp` (three charcoal cubes on the heat manager, occluded by the lid) and `coal-glow.webp` (only the lit cracks), in the same frame as the other layers. Both move with the lid. It also writes `effects.json`, which is merged into `manifest.json` as `effects`: emitter points for the coal (`embers`), the vent, the bowl and the mouthpiece tip, plus `unit`, the size of one model unit as a fraction of the frame height. The two coal layers are declared in the manifest's `extraLayers` (which part they move with, and which one is the glow). The live ember, flame and smoke overlay (`src/components/signature/atmosphereFx.ts`) is drawn in the browser from those points. (Removed on 2026-12-08 and restored the same day at the client's direction.) `assembled.webp` does not include the coal. With the coal group hidden, the harness reproduces the existing part layers (checked on 2026-12-07: alpha identical, about 64 dB PSNR on colour).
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

- Authentic, rights-cleared product photographs for the Collection: hookahs, hookah charcoal, bowls & HMDs, hoses & mouthpieces, glass bases, accessories (six, in that order). They go in `business.gallery` in `src/config/business.ts` and replace the stock photos.
- If product photography is ever approved: the client's own product shots, with property releases, instead of stock.
