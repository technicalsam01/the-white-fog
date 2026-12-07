/**
 * Shared, mutable atmosphere state. Sections write to it (from ScrollTrigger
 * callbacks / tweens); the fog renderer reads it every frame. No React state,
 * so no re-renders.
 */
export type Atmosphere = {
  /** Fog density 0..1 */
  density: number;
  /** Burgundy warmth of background lighting 0..1 */
  tint: number;
  /** Whiteout veil 0..1 */
  white: number;
  /** Smoothed pointer position in 0..1 (y up) */
  pointerX: number;
  pointerY: number;
  /** Pointer influence 0..1 (0 on touch) */
  pointerActive: number;
  /** Bumped whenever a value changes while the render loop is idle. */
  version: number;
};

export const atmosphere: Atmosphere = {
  density: 0.35,
  tint: 0.15,
  white: 0,
  pointerX: 0.5,
  pointerY: 0.5,
  pointerActive: 0,
  version: 0,
};

export const READY_EVENT = "twf:ready";

export function signalReady() {
  if (typeof window === "undefined") return;
  (window as Window & { __twfReady?: boolean }).__twfReady = true;
  window.dispatchEvent(new Event(READY_EVENT));
}

export function onReady(cb: () => void): () => void {
  if ((window as Window & { __twfReady?: boolean }).__twfReady) {
    cb();
    return () => {};
  }
  window.addEventListener(READY_EVENT, cb, { once: true });
  return () => window.removeEventListener(READY_EVENT, cb);
}
