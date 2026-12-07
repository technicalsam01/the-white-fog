/**
 * Motion language. Two families of curve only (entrances vs. transitions),
 * plus gravity for falling type. Every animation in the site pulls from here.
 */
export const ease = {
  /** Entrances, reveals — fast start, long silky settle. */
  out: "expo.out",
  /** Scene transitions, panels. */
  inOut: "power3.inOut",
  /** Gravity: letters falling. */
  fall: "power2.in",
  /** Impact settle after a fall. */
  settle: "elastic.out(1, 0.55)",
  /** Scrubbed tweens are linear; ScrollTrigger scrub smoothing does the feel. */
  none: "none",
} as const;

export const duration = {
  micro: 0.25,
  short: 0.5,
  base: 0.9,
  long: 1.4,
  cinematic: 2.2,
} as const;

export const stagger = {
  chars: 0.045,
  words: 0.08,
  lines: 0.12,
} as const;

/** Scroll lengths for pinned scenes (as % of viewport height). */
export const pinLength = {
  hero: { desktop: 220, mobile: 150 },
  signature: { desktop: 300, mobile: 200 },
} as const;

export const media = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
  finePointer: "(hover: hover) and (pointer: fine)",
} as const;
