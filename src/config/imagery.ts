import type { StaticImageData } from "next/image";
import candlelitLounge from "../../public/images/atmosphere/candlelit-lounge.jpg";
import velvetDoorway from "../../public/images/story/velvet-doorway.jpg";
import hazyRidges from "../../public/images/atmosphere/hazy-ridges.jpg";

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

/*
 * Legally gated product photography is deliberately NOT listed here, so none
 * of its text ships in the public JS bundle. Its list lives in
 * legal-review/photography/manifest.json, served by app/legal-review/[...path]
 * only when legalGates.productImagery is open (or in local legal preview).
 */
