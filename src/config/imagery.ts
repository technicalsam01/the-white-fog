import type { StaticImageData } from "next/image";
import candlelitLounge from "../../public/images/atmosphere/candlelit-lounge.jpg";
import velvetDoorway from "../../public/images/story/velvet-doorway.jpg";
import hazyRidges from "../../public/images/atmosphere/hazy-ridges.jpg";
import velvetFolds from "../../public/images/gallery/velvet-folds.jpg";
import palaceArchLight from "../../public/images/gallery/palace-arch-light.jpg";
import fogLamps from "../../public/images/gallery/fog-lamps.jpg";
import hawaMahalNight from "../../public/images/gallery/hawa-mahal-night.jpg";
import brassDisc from "../../public/images/gallery/brass-disc.jpg";
import jaipurDomeNight from "../../public/images/gallery/jaipur-dome-night.jpg";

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
  /** Gallery mood frames, in grid order (the first is the wide card). Non-product subjects only. */
  gallery: [
    {
      title: "Velvet",
      image: velvetFolds,
      alt: "Deep red velvet curtain folds in low light.",
      credit: { creator: "Nikola Bikar", source: "Unsplash", url: "https://unsplash.com/photos/red-textile-BTxwgNaEwHc" },
    },
    {
      title: "Arch light",
      image: palaceArchLight,
      alt: "An arched window glowing at the end of a dark palace corridor in Jaipur.",
      credit: {
        creator: "Annie Spratt",
        source: "Unsplash",
        url: "https://unsplash.com/photos/black-and-brown-building-ZbQ42sexvGQ",
      },
    },
    {
      title: "White fog",
      image: fogLamps,
      alt: "Street lamps fading into thick fog at night.",
      credit: {
        creator: "Danila Perevoshchikov",
        source: "Unsplash",
        url: "https://unsplash.com/photos/white-light-on-road-during-night-time-y4EkDeDEoSE",
      },
    },
    {
      title: "Pink City nights",
      image: hawaMahalNight,
      alt: "Hawa Mahal in Jaipur, lit up at dusk.",
      credit: { creator: "Kirti Kalla", source: "Unsplash", url: "https://unsplash.com/photos/palace-at-night-JRhvllDBhzs" },
    },
    {
      title: "Polished brass",
      image: brassDisc,
      alt: "A hand holding a polished brass disc against a dark background.",
      credit: {
        creator: "Spencer Liao",
        source: "Unsplash",
        url: "https://unsplash.com/photos/hand-holding-polished-gold-sphere-KJeQKbxPw2U",
      },
    },
    {
      title: "City glow",
      image: jaipurDomeNight,
      alt: "A lit dome above the night lights of Jaipur's old city.",
      credit: {
        creator: "Pari Jain",
        source: "Unsplash",
        url: "https://unsplash.com/photos/a-large-tower-with-a-dome-at-night-jOk3d_FkpqE",
      },
    },
  ],
} satisfies {
  hero: MoodImage;
  story: MoodImage;
  afterline: MoodImage;
  gallery: (MoodImage & { title: string })[];
};

/*
 * Legally gated product photography is deliberately NOT listed here, so none
 * of its text ships in the public JS bundle. Its list lives in
 * legal-review/photography/manifest.json, served by app/legal-review/[...path]
 * only when legalGates.productImagery is open (or in local legal preview).
 */
