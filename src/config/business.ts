/**
 * CENTRAL BUSINESS CONFIGURATION
 *
 * Every value here must be VERIFIED by the client before launch.
 * `null` means "not supplied yet" — the UI renders an honest pending/disabled
 * state instead of inventing data. Never replace a null with a guess.
 */

/** Digits only, international format without "+", e.g. "91XXXXXXXXXX". */
function readWhatsAppNumber(): string | null {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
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
  /** Public city-centre coordinates of Jaipur (not the store location). */
  cityCoordinates: { lat: 26.9124, lng: 75.7873 },

  // TODO(client): verified street address.
  address: null as string | null,
  // TODO(client): verified Google Maps place URL.
  mapsUrl: null as string | null,
  // TODO(client): verified phone number for calls, E.164 format.
  phone: null as string | null,
  whatsappNumber: readWhatsAppNumber(),
  // TODO(client): verified Instagram profile URL.
  instagramUrl: null as string | null,
  // TODO(client): opening hours, e.g. [{ days: "Mon – Sat", hours: "11:00 – 21:00" }]
  openingHours: [] as OpeningHours[],
  // TODO(client): authentic, rights-cleared photography only.
  gallery: [] as GalleryAsset[],

  copyrightYear: 2026,

  /**
   * Approved product GLB for the signature section. Only used when
   * legalGates.productVisualization is open. TODO(legal+client).
   */
  signatureProductModelUrl: null as string | null,
} as const;

/**
 * Brand copy. Everything here is DRAFT brand voice (no factual claims) and
 * must be approved by the client before launch.
 */
export const copy = {
  // TODO(client): approve tagline.
  tagline: "A quieter kind of luxury.",
  heroAfterline: "Some things are better felt than seen.",
  // TODO(client): approve manifesto.
  manifesto:
    "We believe the finest things arrive quietly — shaped with patience, finished with intent, and kept for those who notice the detail. Step in, slow down, and let the room do the talking.",
  // TODO(client): approved factual business description (no claims, awards or history unless verified).
  description:
    "The White Fog is a retail store in Jaipur, Rajasthan. Visit us or start a conversation on WhatsApp for general enquiries.",
} as const;

export const navigation = [
  { id: "signature", label: "Signature" },
  { id: "story", label: "Story" },
  { id: "gallery", label: "Gallery" },
  { id: "visit", label: "Visit" },
  { id: "contact", label: "Contact" },
] as const;

/** Site is noindex until the client confirms launch-ready, verified content. */
export const launch = {
  indexable: false,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
