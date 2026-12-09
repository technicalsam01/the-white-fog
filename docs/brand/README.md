# The White Fog — logo

**Status:** redesign of the client's logo, awaiting client approval.

Preview: `the-white-fog-logo-preview-rainbow.png` (current, with the rainbow arch). The earlier champagne-arch preview is `the-white-fog-logo-preview.png`.

## Rainbow arch (client request, 2026-12-09)

The arch is a refined rainbow; everything else (bowl, smoke, type, layout) is unchanged.
- Seven equal colour bands around the arch, red at the left foot to violet at the right, with smooth OKLab blends between band centres. Built as 18 short arcs, each with a gradient along its chord, so there are no visible steps or seams at any size.
- On dark backgrounds: `#E04A3F` `#EF8B35` `#F3CB4A` `#4DB26B` `#2F9BD6` `#4F5BD0` `#9B5BD0`. On light backgrounds, deeper versions of the same hues: `#C8332C` `#D9712A` `#C99A16` `#2F8C4E` `#2374BF` `#3B45A8` `#7E3FA6`.
- Files: `public/brand/rainbow/` (stacked, horizontal and mark, in `-ivory-rainbow` and `-dark-rainbow`, plus the icon; SVG and transparent PNG). The monochrome versions stay single-colour by design.
- Used on the site: `Logo.tsx`, the map pin, `icon.svg`, `favicon.ico` and `apple-icon.png`.
- Backups: the champagne-arch files in `public/brand/` are unchanged; the champagne `Logo.tsx`, icons and map-pin mark are in `backup-champagne/`.

## Source

The client's logo is `client/the-white-fog-logo-original.pdf`, an unchanged copy of the file they supplied (CorelDRAW X7 export). It has three parts:
- a thick semicircular arch with a mottled rainbow fill;
- a small hookah bowl under the centre of the arch (cup, pinched neck, flat tray, stem), with a small flame above it;
- "THE WHITE FOG" on one line in heavy capitals with a gold gradient.

## What the redesign keeps and changes

| Part | Original | Redesign |
|---|---|---|
| Arch | Thick rainbow band | Same semicircle, as a single champagne band (`#C4A58C`), thinner, ends cut flat on the baseline |
| Bowl | Rainbow fill with a thin outline | Same silhouette (cup, neck, tray, stem), redrawn symmetrically in solid ivory, standing on the arch's baseline |
| Flame | Small orange zigzag | A soft S-curve of smoke, in keeping with the name |
| Name | THE WHITE FOG, one line, gold gradient | THE WHITE FOG, one line, Big Shoulders Black (the site's display face), +7% tracking: "THE" in champagne, "WHITE FOG" in ivory |

No gradients, glows or effects. Two colours on dark backgrounds.

## Versions (`public/brand/`)

Each is an SVG (type outlined, no fonts needed) and a transparent PNG.

| File | Use |
|---|---|
| `the-white-fog-stacked-ivory` | Primary: arch and bowl above the name. Dark backgrounds. 2000 px PNG |
| `the-white-fog-horizontal-ivory` | Mark left, name right. Navbar, footer, narrow spaces. 2400 px PNG |
| `the-white-fog-mark-ivory` | Arch and bowl only. 1024 px PNG |
| `…-mono` (all three) | All ivory, for photos or coloured backgrounds |
| `…-dark` (all three) | Light backgrounds: burgundy `#761E32` arch and "THE", obsidian `#080708` bowl and "WHITE FOG" |
| `the-white-fog-icon` | Simplified mark on the wine tile (`#351019`): heavier arch, larger bowl, no smoke. For sizes under 48 px. 512 px PNG |

## On the site

- `src/components/brand/Logo.tsx`: inline SVG, `variant="horizontal"` (default) or `"stacked"`, coloured with the site's tokens. Used in the navbar and mobile menu (32 px tall), the footer (44 px) and the loader (stacked, 14–21 rem wide).
- The map pin in Visit (`src/components/visit/fogMapScene.ts`) uses the mark with a heavier arch.
- Favicon and home-screen icon: `src/app/icon.svg`, `favicon.ico` (16, 32 and 48 px) and `apple-icon.png` (180 px), all from the simplified icon.
- The hero's hairline doorway outline and the footer's giant outlined "White fog" are separate decorative elements and are unchanged.

## Usage

- **Minimum size:** horizontal 24 px tall; stacked 120 px wide. Below that, use the icon.
- **Clear space:** at least the bowl's height on every side.
- Don't recolour the arch with gradients, add effects, or set the name in another typeface.

## Earlier placeholder

`the-white-fog-mark*.svg`, `the-white-fog-lockup-*.png` and `logo-concepts.png` in this folder are the "Doorway" placeholder drawn before the client's logo was supplied. They are no longer used on the site.

## Fonts

Big Shoulders (SIL Open Font License), outlined into the SVGs from the site's own font file.
