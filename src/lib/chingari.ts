/**
 * CHINGARI: the Hero's letter-break burst, shared so the Story entrance can
 * reuse the exact same sparks (one particle system, not two).
 *
 * A burst is a fixed set of particles evaluated at a burst progress b (0–1).
 * The caller decides what drives b: scroll (Hero) or a one-shot tween (Story).
 * Nothing loops; at b = 1 every particle is gone.
 *
 * kind 0: dust, small and ivory (most of them)
 * kind 1: hot spark, bright core + short orange trail, rises a little, dies fast
 * kind 2: late spark, a hot spark that lingers and is the last to go out
 */

export const SPARK_CORE = "#ffb25a";
export const SPARK_TRAIL = "#c45a2a";
const DUST = "#F1EAE4";

export type Chingari = {
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  start: number;
  span: number;
  size: number;
  seed: number;
  kind: 0 | 1 | 2;
};

export type Origin = { x: number; y: number; w: number; h: number };

/** Deterministic PRNG so particle fields are stable across refreshes. */
export function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seedChingari(
  rand: () => number,
  origins: Origin[],
  o: {
    /** particles per origin */
    per: number;
    /** horizontal / vertical spread of the dust, px */
    spreadX: number;
    spreadY: number;
    /** share of hot sparks (about a third) */
    hotShare?: number;
    /** every Nth hot spark lingers as a late spark; 0 = none */
    lateEvery?: number;
  },
): Chingari[] {
  const hotShare = o.hotShare ?? 0.33;
  const out: Chingari[] = [];
  let hot = 0;
  for (const r of origins) {
    for (let i = 0; i < o.per; i++) {
      const isHot = rand() < hotShare;
      const kind: Chingari["kind"] = !isHot ? 0 : o.lateEvery && ++hot % o.lateEvery === 0 ? 2 : 1;
      const d = rand();
      out.push({
        ox: r.x + rand() * r.w,
        oy: r.y + r.h * (0.25 + rand() * 0.7),
        vx: (rand() - 0.5) * o.spreadX,
        vy: (rand() - 0.62) * o.spreadY,
        // dust is gone by b ≈ 0.85; hot sparks by ≈ 0.75; late sparks by ≈ 0.97
        start: kind === 0 ? d * 0.27 : kind === 1 ? d * 0.45 : 0.25 + d * 0.2,
        span: kind === 0 ? 0.58 : kind === 1 ? 0.16 + rand() * 0.12 : 0.72 - d * 0.2,
        size: 0.5 + rand() * rand() * 2.4,
        seed: rand() * 100,
        kind,
      });
    }
  }
  return out;
}

function at(s: Chingari, t: number) {
  const e = 1 - (1 - t) * (1 - t);
  if (s.kind === 0) {
    return {
      x: s.ox + s.vx * e + Math.sin(s.seed + t * 7) * 10 * t,
      y: s.oy + s.vy * e + Math.cos(s.seed * 1.3 + t * 5) * 8 * t,
    };
  }
  // hot: a short rise, then it stops and dies
  const rise = 14 + Math.abs(s.vy) * 0.18;
  return { x: s.ox + s.vx * 0.3 * e + Math.sin(s.seed + t * 9) * 5 * t, y: s.oy - rise * e };
}

/** Draws the burst at progress b. Does not clear the canvas. */
export function drawChingari(g: CanvasRenderingContext2D, sparks: Chingari[], b: number) {
  g.globalCompositeOperation = "source-over";
  g.fillStyle = DUST;
  for (const s of sparks) {
    if (s.kind !== 0) continue;
    const t = (b - s.start) / s.span;
    if (t <= 0 || t >= 1) continue;
    const p = at(s, t);
    g.globalAlpha = Math.min(1, t * 10) * Math.pow(1 - t, 1.4) * 0.9;
    g.fillRect(p.x, p.y, s.size, s.size);
  }

  g.globalCompositeOperation = "lighter";
  g.lineCap = "round";
  for (const s of sparks) {
    if (s.kind === 0) continue;
    const t = (b - s.start) / s.span;
    if (t <= 0 || t >= 1) continue;
    const a =
      s.kind === 1
        ? Math.min(1, t * 14) * Math.pow(1 - t, 2.2)
        : Math.min(1, t * 14) * Math.pow(1 - t, 0.7) * (0.75 + 0.25 * Math.sin(s.seed + t * 60));
    const p = at(s, t);
    const q = at(s, Math.max(0, t - 0.025 / s.span));
    g.globalAlpha = a * 0.6;
    g.strokeStyle = SPARK_TRAIL;
    g.lineWidth = Math.max(1, s.size * 0.6);
    g.beginPath();
    g.moveTo(q.x, q.y + 3);
    g.lineTo(p.x, p.y);
    g.stroke();
    g.globalAlpha = a;
    g.fillStyle = SPARK_CORE;
    g.beginPath();
    g.arc(p.x, p.y, 0.7 + s.size * 0.45, 0, Math.PI * 2);
    g.fill();
  }
  g.globalAlpha = 1;
  g.globalCompositeOperation = "source-over";
}
