# The White Fog — website

Single-page brand site for The White Fog, Jaipur. Next.js 16 (App Router), React 19, Tailwind CSS 4, GSAP, three.js and MapLibre GL.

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
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Verified WhatsApp number, `91` + 10 digits. Until set, the enquiry form and WhatsApp button show a disabled state. |
| `NEXT_PUBLIC_SITE_URL` | The live site URL, e.g. `https://example.com`. **Set this for production**: it is used for metadata and social previews. |
| `NEXT_PUBLIC_LEGAL_PREVIEW` | `1` shows legally gated content in `next dev` only, for legal review. Ignored by production builds. |

## Before launch

- **Business details** live in `src/config/business.ts`. Every `TODO(client)` there is a fact only you can supply (address, Maps link, hours, Instagram, photography, approved copy). Empty values render an honest "to be confirmed" state, never a guess.
- **Search indexing** is off (`launch.indexable` in `src/config/business.ts`). Turn it on once the details above are verified.
- **Legal pages** (`/privacy`, `/terms`) are placeholders and must be written by a qualified legal professional. The privacy policy should mention that the map loads tiles from OpenFreeMap.
- **Legal gates** in `src/config/legal.ts` keep product imagery, the product render and product wording off. Only open one with a recorded legal approval; see `docs/BLUEPRINT.md`.

## Where things are

| Path | What |
|---|---|
| `src/app/` | Page, layout, legal pages, icons, and the gated-asset route |
| `src/components/sections/` | The page sections, in scroll order |
| `src/components/visit/` | The interactive map (style, scene, component) |
| `src/config/` | Business facts, copy, brand colours, motion timings, legal gates, imagery |
| `legal-review/` | Legally gated assets, served only when their gate is open. Kept out of Git (see `.gitignore`); hand them over separately |
| `public/images/` | Licensed mood photography |
| `docs/` | Blueprint, image credits and licences, brand / logo guide |

## Third-party services

- **Map:** [OpenFreeMap](https://openfreemap.org) vector tiles with OpenStreetMap data. Free, no API key; the on-map credit is required and must stay.
- **Fonts:** Google Fonts via `next/font`, self-hosted at build time.
- **WhatsApp:** `wa.me` links only. No form data is stored or sent to a server by this site.
