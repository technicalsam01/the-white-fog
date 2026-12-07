# The White Fog — logo

**Status:** proposal, awaiting client approval.

## The mark: "Doorway"

A slender Jaipur arch drawn in a single champagne line. Three bands of fog drift across its threshold, passing in front of the arch (the line breaks where the fog crosses it). Inside, one small diamond: a warm point of light, and a nod to Jaipur's gem trade.

Why this one:
- **Place:** the arch comes from Jaipur's architecture, without being a cliché of it.
- **Entrance:** it is a doorway, matching the brand's invitation, "Step in, slow down, and let the room do the talking."
- **Fog:** the name, drawn literally but quietly, fading from bright to faint like the site's fog.
- **Restraint:** one line weight, two colours, and no ornament beyond the gem. "A quieter kind of luxury."

It names no product category, so it is safe for public use while `categoryMentions` is off.

## Directions explored

See `logo-concepts.png`.

| # | Direction | Verdict |
|---|---|---|
| 01 | **Doorway**: arch, fog and a gem | **Chosen.** Distinctive, tells the story, and still reads at 16 px. |
| 02 | Fog W: the W of WHITE dissolving into fog | Clever, but it reads as a generic single-letter monogram. |
| 03 | Pressed wordmark: type only, echoing the hero's press line | Strong on the site, but has no symbol for icons or a favicon. |
| 04 | Seal: ring text with fog at its centre | Good for print and packaging; too busy at nav size, and the ring text is illegible as a favicon. |

## Lockups

- **Horizontal:** the mark plus *the* (Instrument Serif italic, champagne) over **WHITE FOG** (Big Shoulders Black, ivory, +6% tracking). Used in the site nav.
- **Stacked:** the mark above the same wordmark, centred.
- **On light backgrounds:** burgundy `#761E32` replaces champagne, and obsidian `#080708` replaces ivory.

## Colours

Obsidian `#080708` · Ivory `#F1EAE4` · Champagne `#C4A58C` · Burgundy `#761E32` · Wine `#351019` (icon tile).

## Files

| File | Use |
|---|---|
| `the-white-fog-mark.svg` | Mark, vector, for dark backgrounds |
| `the-white-fog-mark-on-light.svg` | Mark, vector, for light backgrounds |
| `the-white-fog-lockup-horizontal.png` | Horizontal lockup, transparent, for dark backgrounds |
| `the-white-fog-lockup-horizontal-on-light.png` | Horizontal lockup, transparent, for light backgrounds |
| `the-white-fog-lockup-stacked.png` | Stacked lockup, transparent, for dark backgrounds |
| `logo-concepts.png` | The four directions explored |
| `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/apple-icon.png` | Favicon and home-screen icon: a simplified mark (two fog lines, heavier strokes) on a wine tile |
| `src/components/brand/LogoMark.tsx` | The mark as a React component (uses the site's colour tokens) |

## Notes and usage

- **Wordmark files:** the lockups are PNG because the wordmark uses the site's web fonts (Big Shoulders and Instrument Serif, both under the SIL Open Font License). For fully vector lockups, outline the type in a design tool.
- **Clear space:** keep at least the width of the gem's diamond × 4 around the mark. Minimum size is 20 px tall on screen. Below 32 px, use the simplified icon.
- **Where it appears on the site:** nav, loader and footer, as the mark plus wordmark (`LogoMark`); favicon (`src/app/favicon.ico` at 16, 32 and 48 px, plus `icon.svg`); home-screen icon (`apple-icon.png`). The giant outlined "White fog" in the footer is a separate typographic element and is unchanged.
- **Before final use:** run a trademark search before adopting the mark.
