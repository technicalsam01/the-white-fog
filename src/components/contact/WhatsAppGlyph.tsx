/** Minimal line-drawn chat glyph in the spirit of the WhatsApp mark (decorative). */
export function WhatsAppGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.8l4.5-1.2A8.8 8.8 0 1 0 12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.1 8.3c.2-.4.5-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.3.6 1.3 1.9 2.8 2.5.2.1.4 0 .5-.1l.6-.7c.2-.2.3-.2.5-.1l1.6.8c.2.1.3.2.3.4 0 .5-.2 1.3-.9 1.6-.6.3-1.4.4-3-.3-2.1-.9-3.5-3-3.7-3.3-.2-.3-1-1.3-1-2.5 0-1.1.6-1.7.8-1.9Z"
        fill="currentColor"
      />
    </svg>
  );
}
