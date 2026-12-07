import { useId } from "react";

/**
 * The White Fog — "Doorway" mark: a Jaipur arch, fog drifting across its
 * threshold, one warm gem of light inside. Source files: docs/brand/.
 * Decorative by default; give the surrounding link or heading the name.
 */
export function LogoMark({ className, strokeWidth = 1.6 }: { className?: string; strokeWidth?: number }) {
  const mask = useId();
  return (
    <svg viewBox="0 0 48 64" fill="none" aria-hidden className={className}>
      <defs>
        <mask id={mask}>
          <rect width="48" height="64" fill="#fff" />
          <rect x="3.5" y="38" width="5" height="4" fill="#000" />
          <rect x="39.5" y="45" width="5" height="4" fill="#000" />
          <rect x="3.5" y="52" width="5" height="4" fill="#000" />
        </mask>
      </defs>
      <path
        d="M6 62V26C6 14 17 9 24 2C31 9 42 14 42 26V62"
        stroke="var(--color-champagne)"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        mask={`url(#${mask})`}
      />
      <path d="M24 15.5L26.5 18.5L24 21.5L21.5 18.5Z" fill="var(--color-champagne)" />
      <path d="M1 40H30" stroke="var(--color-ivory)" strokeWidth={strokeWidth} strokeLinecap="round" />
      <path d="M15 47H47" stroke="var(--color-ivory)" strokeWidth={strokeWidth} strokeLinecap="round" opacity={0.62} />
      <path d="M4 54H34" stroke="var(--color-ivory)" strokeWidth={strokeWidth} strokeLinecap="round" opacity={0.34} />
    </svg>
  );
}
