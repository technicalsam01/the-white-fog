# The White Fog — website

Single-page brand site for The White Fog, Jaipur. Next.js 16 (App Router), React 19, Tailwind CSS 4, GSAP and MapLibre GL.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm run start    # serves the production build
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in what you have. All three are public by design (they reach the browser); never put secrets in a `NEXT_PUBLIC_` variable.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional override for the WhatsApp number, `91` + 10 digits. Defaults to the store number from the Google listing (`src/config/business.ts`). |
| `NEXT_PUBLIC_SITE_URL` | The live site URL, e.g. `https://example.com`. **Set this for production**: it is used for metadata and social previews. |

## Before launch

- **Business details** live in `src/config/business.ts`. Every `TODO(client)` there is a fact only you can supply (address, Maps link, hours, Instagram, photography, approved copy). Empty values render an honest "to be confirmed" state, never a guess.
- **Search indexing** is off (`launch.indexable` in `src/config/business.ts`). Turn it on once the details above are verified.
- **Legal pages** (`/privacy`, `/terms`) are placeholders and must be written by a qualified legal professional. The privacy policy should mention that the map loads tiles from OpenFreeMap.
- **Content rules** in `docs/CONTENT-RULES.md` list the specific legal and Google Ads rules that apply (tobacco and flavours, hookah-bar service, e-hookahs) and the items flagged for a lawyer.

## Where things are

| Path | What |
|---|---|
| `src/app/` | Page, layout, legal pages and icons |
| `src/components/sections/` | The page sections, in scroll order |
| `src/components/visit/` | The interactive map (style, scene, component) |
| `src/config/` | Business facts, copy, brand colours, motion timings, imagery |
| `legal-review/` | Unpublished working files (stock hookah photos not selected for the site, and the render's source). Kept out of Git (see `.gitignore`) |
| `public/renders/hookah/` | Signature exploded-view layers, including the coal layers |
| `public/images/` | Licensed hookah photography (Gallery, Collection) and one graded background |
| `docs/` | Blueprint, image credits and licences, brand / logo guide |

## Third-party services

- **Map:** [OpenFreeMap](https://openfreemap.org) vector tiles with OpenStreetMap data. Free, no API key; the on-map credit is required and must stay.
- **Fonts:** Google Fonts via `next/font`, self-hosted at build time.
- **WhatsApp:** `wa.me` links only. No form data is stored or sent to a server by this site.
