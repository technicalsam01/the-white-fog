import type { StaticImageData } from "next/image";
import bowlSmokeFoil from "../../public/images/hookah/bowl-smoke-foil.jpg";
import hookahBarPendants from "../../public/images/hookah/hookah-bar-pendants.jpg";
import hookahLoungeSmoke from "../../public/images/hookah/hookah-lounge-smoke.jpg";
import charcoalCubesGlow from "../../public/images/hookah/charcoal-cubes-glow.jpg";
import coalOnFoil from "../../public/images/hookah/coal-on-foil.jpg";
import tongsCoalDim from "../../public/images/hookah/tongs-coal-dim.jpg";
import hazyRidges from "../../public/images/atmosphere/hazy-ridges.jpg";
import colHookahs from "../../public/images/collection/hookahs.jpg";
import colCharcoal from "../../public/images/collection/charcoal.jpg";
import colBowls from "../../public/images/collection/bowls-hmds.jpg";
import colHoses from "../../public/images/collection/hoses-mouthpieces.jpg";
import colGlass from "../../public/images/collection/glass-bases.jpg";
import colAccessories from "../../public/images/collection/accessories.jpg";

/**
 * PHOTOGRAPHY (licensed stock)
 *
 * Representative hookah photographs, not taken at The White Fog; the client's
 * own product photos will replace them. Licences verified on each source page
 * (see docs/IMAGE-CREDITS.md); credited on the page anyway.
 */
export type Credit = { creator: string; source: "Unsplash" | "Pexels"; url: string };
export type MoodImage = { image: StaticImageData; alt: string; credit: Credit };

export const imagery = {
  hero: {
    image: bowlSmokeFoil,
    alt: "",
    credit: {
      creator: "Luciano Oliveira",
      source: "Unsplash",
      url: "https://unsplash.com/photos/a-dark-room-with-smoke-coming-out-of-a-vase-iLXgS_QdDoM",
    },
  },
  story: {
    image: hookahBarPendants,
    alt: "Three hookahs with clear and dark glass bases standing in a row under a glass pendant lamp.",
    credit: {
      creator: "Pavel Danilyuk",
      source: "Pexels",
      url: "https://www.pexels.com/photo/water-pipes-on-bar-counter-7518748/",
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

/** Gallery photographs, in grid order. */
export const gallery: (MoodImage & { title: string })[] = [
  {
    title: "Brass & glass",
    image: hookahLoungeSmoke,
    alt: "A brass hookah with a glass base wrapped in drifting smoke.",
    credit: { creator: "Yaşar Başkurt", source: "Pexels", url: "https://www.pexels.com/photo/atmospheric-hookah-lounge-with-smoky-ambiance-31711058/" },
  },
  {
    title: "Charcoal",
    image: charcoalCubesGlow,
    alt: "A small stack of charcoal cubes in a dark bowl, glowing red-orange.",
    credit: { creator: "Annisa Nuriddar", source: "Pexels", url: "https://www.pexels.com/photo/close-up-shot-of-hot-charcoal-9461920/" },
  },
  {
    title: "Coal on the bowl",
    image: coalOnFoil,
    alt: "Three charcoal cubes glowing red on a foil-covered hookah bowl.",
    credit: { creator: "EMD Optics", source: "Unsplash", url: "https://unsplash.com/photos/glowing-red-hookah-coals-on-bowl-CBixRT-ikSE" },
  },
  {
    title: "Tongs & heat manager",
    image: tongsCoalDim,
    alt: "Metal tongs setting a glowing charcoal cube onto a heat manager above the bowl.",
    credit: { creator: "Hanifi Sarıkaya", source: "Pexels", url: "https://www.pexels.com/photo/close-up-of-burning-hookah-charcoal-in-dim-light-30694808/" },
  },
];

/**
 * COLLECTION TILES: one representative product photograph per category
 * (licensed stock, credited on the card; see docs/IMAGE-CREDITS.md). Grid
 * order; the first is the wide card. `position` sets the crop focus.
 */
export const collection: (MoodImage & { title: string; note: string; position?: string })[] = [
  {
    title: "Hookahs",
    note: "Complete sets",
    image: colHookahs,
    alt: "Rows of ornate hookahs with coloured stems, trays and hoses on display for sale.",
    credit: { creator: "Alex Muzenhardt", source: "Unsplash", url: "https://unsplash.com/photos/collection-of-ornate-hookahs-for-sale-3bloh6bFO_w" },
  },
  {
    title: "Hookah charcoal",
    note: "Coal",
    image: colCharcoal,
    alt: "Charcoal cubes glowing red on a metal heat plate.",
    credit: { creator: "Leon Kohle", source: "Pexels", url: "https://www.pexels.com/photo/charcoal-on-a-metal-plate-12568621/" },
    position: "30% 50%",
  },
  {
    title: "Bowls & HMDs",
    note: "Heat management",
    image: colBowls,
    alt: "A ceramic hookah bowl, a foil-wrapped bowl and a metal heat management device stacked together.",
    credit: { creator: "Cachimberos Spain", source: "Pexels", url: "https://www.pexels.com/photo/aluminum-foil-wrapped-on-shisha-21243829/" },
  },
  {
    title: "Hoses & mouthpieces",
    note: "Replacement parts",
    image: colHoses,
    alt: "A green hookah hose and mouthpiece in close-up against warm light.",
    credit: { creator: "Awesome Sauce Creative", source: "Unsplash", url: "https://unsplash.com/photos/green-and-gray-hookah-_ynhWwRBKXk" },
    position: "70% 50%",
  },
  {
    title: "Glass bases",
    note: "Clear & smoked glass",
    image: colGlass,
    alt: "A row of hookahs with clear and smoked glass bases on a counter.",
    credit: { creator: "Pavel Danilyuk", source: "Pexels", url: "https://www.pexels.com/photo/a-selection-of-hookahs-7518749/" },
    position: "50% 85%",
  },
  {
    title: "Accessories",
    note: "Tongs, coal baskets & more",
    image: colAccessories,
    alt: "Tongs lifting a glowing coal from a metal coal basket.",
    credit: { creator: "Sergei Starostin", source: "Pexels", url: "https://www.pexels.com/photo/glowing-charcoal-in-metal-holder-close-up-28834323/" },
  },
];
