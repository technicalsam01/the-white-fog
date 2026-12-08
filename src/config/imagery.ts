import type { StaticImageData } from "next/image";
import candlelitLounge from "../../public/images/atmosphere/candlelit-lounge.jpg";
import velvetDoorway from "../../public/images/story/velvet-doorway.jpg";
import hazyRidges from "../../public/images/atmosphere/hazy-ridges.jpg";
import hookahs from "../../public/images/collection/hookahs.webp";
import bowls from "../../public/images/collection/bowls.webp";
import hoses from "../../public/images/collection/hoses.webp";
import mouthpieces from "../../public/images/collection/mouthpieces.webp";
import glassBases from "../../public/images/collection/glass-bases.webp";
import stems from "../../public/images/collection/stems.webp";

/**
 * MOOD PHOTOGRAPHY (licensed stock)
 *
 * These are NOT photographs of The White Fog. They set the art direction until
 * the client's own photography exists, and are labelled as reference imagery
 * on the page. Licences verified on each source page — see docs/IMAGE-CREDITS.md.
 * Unsplash License: free commercial use, no attribution required (credited anyway).
 */
export type Credit = { creator: string; source: "Unsplash" | "Pexels"; url: string };
export type MoodImage = { image: StaticImageData; alt: string; credit: Credit };

export const imagery = {
  hero: {
    image: candlelitLounge,
    alt: "",
    credit: {
      creator: "Yanhao Fang",
      source: "Unsplash",
      url: "https://unsplash.com/photos/dimly-lit-bar-with-tables-chairs-and-glowing-candles-K_mH8Pdt_lY",
    },
  },
  story: {
    image: velvetDoorway,
    alt: "A heavy velvet curtain drawn beside tall glass doors in low light.",
    credit: {
      creator: "atelierbyvineeth",
      source: "Unsplash",
      url: "https://unsplash.com/photos/a-velvet-curtain-hangs-beside-glass-doors-cMT-u75jwAs",
    },
  },
  /** Behind the hero's closing line: hills fading into haze, graded down to a whisper. */
  afterline: {
    image: hazyRidges,
    alt: "",
    credit: {
      creator: "Hardik P",
      source: "Unsplash",
      url: "https://unsplash.com/photos/green-mountains-under-white-sky-during-daytime-JlMs-k1nuHM",
    },
  },
} satisfies {
  hero: MoodImage;
  story: MoodImage;
  afterline: MoodImage;
};

/**
 * COLLECTION TILES: cut-outs of the signature hookah render (original work,
 * see docs/IMAGE-CREDITS.md). Device parts only: no coal, smoke or in-use
 * imagery (docs/CONTENT-RULES.md). Grid order; the first is the wide card.
 */
export const collection: { title: string; note: string; image: StaticImageData; alt: string }[] = [
  { title: "Hookahs", note: "Complete sets", image: hookahs, alt: "Render of an assembled hookah with a burgundy glass base and champagne-metal stem." },
  { title: "Bowls", note: "Accessories", image: bowls, alt: "Render of a burgundy hookah bowl." },
  { title: "Hoses", note: "Accessories", image: hoses, alt: "Render of a dark hookah hose." },
  { title: "Mouthpieces", note: "Accessories", image: mouthpieces, alt: "Render of a champagne-metal hookah mouthpiece." },
  { title: "Glass bases", note: "Parts", image: glassBases, alt: "Render of a burgundy glass hookah base." },
  { title: "Stems & spares", note: "Parts", image: stems, alt: "Render of a champagne-metal hookah stem." },
];
