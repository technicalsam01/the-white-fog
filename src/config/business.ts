/**
 * CENTRAL BUSINESS CONFIGURATION
 *
 * Every value here must be VERIFIED by the client before launch.
 * `null` means "not supplied yet" — the UI renders an honest pending/disabled
 * state instead of inventing data. Never replace a null with a guess.
 */

/** Store number from the Google Business listing (089491 03123), confirmed by the client for WhatsApp. */
const LISTED_NUMBER = "918949103123";

/** Digits only, international format without "+". The env var overrides the listed number. */
function readWhatsAppNumber(): string | null {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || LISTED_NUMBER;
  // Indian mobile numbers: 91 + 10 digits starting 6–9.
  return /^91[6-9]\d{9}$/.test(raw) ? raw : null;
}

export type OpeningHours = { days: string; hours: string };
export type GalleryAsset = {
  /** Path under /public or remote URL configured in next.config. */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Must be true: only client-supplied, rights-cleared imagery. */
  clientSupplied: true;
};

export const business = {
  name: "The White Fog",
  legalName: null as string | null, // TODO(client): registered legal entity name
  city: "Jaipur",
  region: "Rajasthan",
  country: "India",
  /**
   * Store location from the Google Business listing (place pin, plus code VR26+FH Jaipur).
   * Checked 2026-12-08: the pin decodes to the listing's plus code, and sits beside the
   * railway line on the Malviya Nagar / Jagatpura side, matching the listed address.
   */
  coordinates: { lat: 26.8511642, lng: 75.8114791 },

  /** Street address as listed on Google ("Under Pas" typo corrected). */
  address:
    "10/863, GT Rd, near Railway Under Pass, Vidhyadhar Nagar, Sector 10, Malviya Nagar, Jaipur, Rajasthan 302017" as
      | string
      | null,
  postalCode: "302017",
  /** Google Maps place page (directions open from there). */
  mapsUrl:
    "https://www.google.com/maps/place/THE+WHITE+FOG/@26.8511642,75.8114791,17z/data=!4m6!3m5!1s0x396db674ca7faf03:0x8878d39e68244f9c!8m2!3d26.8511642!4d75.8114791" as
      | string
      | null,
  /** Phone for calls, E.164, from the Google listing. */
  phone: "+918949103123" as string | null,
  phoneDisplay: "089491 03123",
  whatsappNumber: readWhatsAppNumber(),
  // TODO(client): verified Instagram profile URL.
  instagramUrl: null as string | null,
  /** From the Google listing: open every day. */
  openingHours: [{ days: "Every day", hours: "11 AM – 11 PM" }] as OpeningHours[],
  // TODO(client): authentic, rights-cleared photography only.
  gallery: [] as GalleryAsset[],

  copyrightYear: 2026,
} as const;

/**
 * Brand copy. Everything here is DRAFT brand voice (no factual claims) and
 * must be approved by the client before launch.
 */
export const copy = {
  // TODO(client): approve tagline.
  tagline: "Hookahs, accessories and replacement parts in Malviya Nagar, Jaipur.",
  heroAfterline: "Everything for your hookah, in one store.",
  // TODO(client): approve manifesto.
  manifesto:
    "The White Fog is a hookah store in Malviya Nagar, Jaipur. We sell hookahs and hookah accessories, and help customers choose a complete setup or find the right part for the hookah they already own.",
  // TODO(client): approved factual business description (no claims, awards or history unless verified).
  description:
    "The White Fog is a hookah store in Malviya Nagar, Jaipur, for premium hookahs and accessories. Visit the store or message us on WhatsApp.",
} as const;

export const navigation = [
  { id: "signature", label: "Hookah" },
  { id: "story", label: "About" },
  { id: "collection", label: "Collection" },
  { id: "gallery", label: "Gallery" },
  { id: "visit", label: "Visit" },
  { id: "contact", label: "Contact" },
] as const;

/** Site is noindex until the client confirms launch-ready, verified content. */
export const launch = {
  indexable: false,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
