/**
 * Ember, flame and smoke overlay for the gated exploded view (Canvas 2D).
 *
 * Emitters are DOM markers that live inside the part layers, so they follow the
 * GSAP lift and scale exactly; this module only reads their positions. Nothing
 * here moves or resizes the product. Smoke is kept out of the nav (clipped and
 * faded below it) and away from visible part labels (erased around them).
 *
 * Only mounted by ExplodedView, i.e. behind legalGates.productVisualization.
 */

export type FxPoint = { x: number; y: number };
export type FxManifest = { embers: FxPoint[]; vent: FxPoint; bowl: FxPoint; tip: FxPoint; unit: number };

type Opts = {
  canvas: HTMLCanvasElement;
  root: HTMLElement;
  stack: HTMLElement;
  embers: HTMLElement[];
  vent: HTMLElement;
  bowl: HTMLElement;
  tip: HTMLElement;
  glowLayers: HTMLElement[];
  unit: number;
  /** Scroll progress of the signature sequence, 0–1. */
  getProgress: () => number;
  reduced: boolean;
};

type Puff = { x: number; y: number; vx: number; vy: number; age: number; life: number; r0: number; r1: number; a: number; ph: number };
/** hot: a few sparks read hotter (Hero chingari colours), rise less and die fast. */
type Spark = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; ph: number; hot: boolean };

const SMOKE = "232,226,218"; // ivory-grey, same family as the site fog
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Scroll-tied amounts. Assembled: a little · separation/anatomy: steady · return: thins out. */
function amounts(p: number) {
  const smoke = p < 0.8 ? 0.45 + 0.3 * smooth(0.08, 0.3, p) : 0.75 - 0.55 * smooth(0.8, 1, p);
  const bowl = smooth(0.18, 0.4, p) * (1 - smooth(0.78, 0.9, p)); // only once the bowl is clear of the lid
  const sparks = p < 0.8 ? 1 : 1 - 0.5 * smooth(0.8, 1, p);
  return { smoke, bowl, sparks };
}

export function createAtmosphereFx(o: Opts) {
  const ctx = o.canvas.getContext("2d");
  if (!ctx) return { dispose() {} };
  const c = ctx;
  const canFilter = typeof c.filter === "string";

  // soft round sprite, tinted once
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const sg = sprite.getContext("2d")!;
  const grad = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${SMOKE},1)`);
  grad.addColorStop(0.45, `rgba(${SMOKE},0.45)`);
  grad.addColorStop(1, `rgba(${SMOKE},0)`);
  sg.fillStyle = grad;
  sg.fillRect(0, 0, 64, 64);

  let w = 0;
  let h = 0;
  let dpr = 1;
  let rootRect = o.root.getBoundingClientRect();
  const nav = document.querySelector("header");
  let puffs: Puff[] = [];
  let sparks: Spark[] = [];
  let carry = { vent: 0, bowl: 0, tip: 0, spark: 0 };
  let ignitedAt = -1;
  let clock = 0;
  let raf = 0;
  let last = 0;
  let onScreen = false;
  let rnd: () => number = Math.random;
  // mobile: fewer sparks, same timing
  const maxSparks = window.matchMedia("(max-width: 1023px)").matches ? 5 : 8;

  const at = (el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2 - rootRect.left, y: r.top + r.height / 2 - rootRect.top };
  };

  function measure() {
    rootRect = o.root.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rootRect.width;
    h = rootRect.height;
    o.canvas.width = Math.round(w * dpr);
    o.canvas.height = Math.round(h * dpr);
  }

  function emit(dt: number, p: number, u: number) {
    const a = amounts(p);
    const vent = at(o.vent);
    const bowl = at(o.bowl);
    const tip = at(o.tip);
    const add = (key: keyof typeof carry, rate: number, make: () => void) => {
      carry[key] += rate * dt;
      while (carry[key] >= 1) {
        carry[key] -= 1;
        make();
      }
    };
    add("vent", 10 * a.smoke, () =>
      puffs.push({ x: vent.x + (rnd() - 0.5) * 0.06 * u, y: vent.y, vx: (rnd() - 0.5) * 0.03 * u, vy: -(0.28 + rnd() * 0.1) * u, age: 0, life: 4 + rnd() * 2, r0: 0.025 * u, r1: (0.2 + rnd() * 0.1) * u, a: 0.11, ph: rnd() * 6.28 }),
    );
    add("bowl", 6 * a.bowl, () =>
      puffs.push({ x: bowl.x + (rnd() - 0.5) * 0.08 * u, y: bowl.y, vx: (rnd() - 0.5) * 0.03 * u, vy: -(0.2 + rnd() * 0.1) * u, age: 0, life: 2.5 + rnd(), r0: 0.02 * u, r1: 0.16 * u, a: 0.06, ph: rnd() * 6.28 }),
    );
    add("tip", 1.4 * a.smoke, () =>
      puffs.push({ x: tip.x, y: tip.y, vx: 0.05 * u, vy: -0.12 * u, age: 0, life: 2.2 + rnd() * 0.8, r0: 0.01 * u, r1: 0.09 * u, a: 0.05, ph: rnd() * 6.28 }),
    );
    if (!o.reduced && sparks.length < maxSparks && o.embers.length) {
      add("spark", 0.7 * a.sparks, () => {
        const s = at(o.embers[Math.floor(rnd() * o.embers.length)]);
        const hot = rnd() < 0.33;
        sparks.push({
          x: s.x + (rnd() - 0.5) * 0.1 * u,
          y: s.y,
          vx: (rnd() - 0.5) * (hot ? 0.12 : 0.24) * u,
          vy: -(hot ? 0.25 + rnd() * 0.2 : 0.35 + rnd() * 0.35) * u,
          age: 0,
          life: hot ? 0.35 + rnd() * 0.25 : 0.7 + rnd() * 0.8,
          size: Math.max(1, 0.012 * u),
          ph: rnd() * 6.28,
          hot,
        });
      });
    }
  }

  function step(dt: number, u: number) {
    const drift = 0.05 * u; // lean right, away from the left-hand labels
    for (const q of puffs) {
      q.age += dt;
      q.x += (q.vx + drift + Math.sin(q.age * 1.1 + q.ph) * 0.06 * u * Math.min(1, q.age)) * dt;
      q.y += q.vy * dt;
      q.vy *= 1 - 0.12 * dt;
    }
    puffs = puffs.filter((q) => q.age < q.life);
    for (const s of sparks) {
      s.age += dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vy *= 1 - 0.6 * dt;
    }
    sparks = sparks.filter((s) => s.age < s.life);
  }

  /** Glow 0–1: faint before lighting, settles to a low steady burn after the flame. */
  function glowLevel() {
    if (o.reduced) return 0.85;
    const t = ignitedAt < 0 ? 0 : clock - ignitedAt;
    const base = 0.2 + 0.68 * smooth(0.4, 2.4, t);
    return base * (0.9 + 0.06 * Math.sin(clock * 2.3) + 0.04 * Math.sin(clock * 5.7));
  }

  function draw(u: number) {
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    const g = glowLevel();
    for (const el of o.glowLayers) el.style.opacity = g.toFixed(3);

    // smoke
    c.globalCompositeOperation = "source-over";
    for (const q of puffs) {
      const t = q.age / q.life;
      const r = q.r0 + (q.r1 - q.r0) * t;
      c.globalAlpha = q.a * smooth(0, 0.12, t) * Math.pow(1 - t, 1.5);
      c.drawImage(sprite, q.x - r, q.y - r, r * 2, r * 2);
    }
    c.globalAlpha = 1;

    // warm halo on the coal, sparks, and the short flame while lighting
    c.globalCompositeOperation = "lighter";
    for (const el of o.embers) {
      const p = at(el);
      const rr = 0.22 * u;
      const hg = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr);
      hg.addColorStop(0, `rgba(196,72,40,${0.16 * g})`);
      hg.addColorStop(1, "rgba(118,30,50,0)");
      c.fillStyle = hg;
      c.fillRect(p.x - rr, p.y - rr, rr * 2, rr * 2);
    }
    c.lineCap = "round";
    for (const s of sparks) {
      const t = s.age / s.life;
      if (s.hot) {
        // bright core + short orange trail, like the Hero chingari
        const a = Math.min(1, t * 14) * Math.pow(1 - t, 2);
        c.globalAlpha = a * 0.6;
        c.strokeStyle = "#c45a2a";
        c.lineWidth = Math.max(1, s.size * 0.8);
        c.beginPath();
        c.moveTo(s.x - s.vx * 0.06, s.y - s.vy * 0.06);
        c.lineTo(s.x, s.y);
        c.stroke();
        c.globalAlpha = a;
        c.fillStyle = "#ffb25a";
        c.beginPath();
        c.arc(s.x, s.y, s.size * 1.1, 0, Math.PI * 2);
        c.fill();
        c.globalAlpha = 1;
        continue;
      }
      const a = (1 - t) * (0.7 + 0.3 * Math.sin(s.age * 40 + s.ph));
      const r = s.size * (1.6 - t);
      const sg2 = c.createRadialGradient(s.x, s.y, 0, s.x, s.y, r * 3);
      sg2.addColorStop(0, `rgba(255,214,170,${a})`);
      sg2.addColorStop(0.35, `rgba(222,98,46,${a * 0.55})`);
      sg2.addColorStop(1, "rgba(118,30,50,0)");
      c.fillStyle = sg2;
      c.fillRect(s.x - r * 3, s.y - r * 3, r * 6, r * 6);
    }
    if (!o.reduced && ignitedAt >= 0) {
      const t = clock - ignitedAt;
      const f = smooth(0.15, 0.45, t) * (1 - smooth(1.4, 2.3, t));
      if (f > 0.01) {
        // one short flame on the coal, once, while it lights
        o.embers.slice(0, 1).forEach((el, i) => {
          const p = at(el);
          const fh = 0.16 * u * f * (0.85 + 0.15 * Math.sin(clock * 23 + i * 2));
          const fw = 0.055 * u * f;
          const fg = c.createRadialGradient(p.x, p.y - fh * 0.25, 0, p.x, p.y - fh * 0.3, fh);
          fg.addColorStop(0, `rgba(255,236,206,${0.85 * f})`);
          fg.addColorStop(0.35, `rgba(236,140,62,${0.6 * f})`);
          fg.addColorStop(1, "rgba(118,30,50,0)");
          c.fillStyle = fg;
          c.beginPath();
          c.moveTo(p.x - fw, p.y);
          c.quadraticCurveTo(p.x - fw * 0.9, p.y - fh * 0.55, p.x + Math.sin(clock * 9 + i) * fw * 0.3, p.y - fh);
          c.quadraticCurveTo(p.x + fw * 0.9, p.y - fh * 0.55, p.x + fw, p.y);
          c.closePath();
          c.fill();
        });
      }
    }

    // keep labels readable: erase anything over a visible label
    c.globalCompositeOperation = "destination-out";
    if (canFilter) c.filter = "blur(4px)";
    o.root.querySelectorAll<HTMLElement>("[data-label]").forEach((el) => {
      if (el.style.visibility === "hidden" || !(parseFloat(el.style.opacity) > 0.05)) return;
      const r = el.getBoundingClientRect();
      c.fillStyle = "#000";
      c.fillRect(r.left - rootRect.left - 6, r.top - rootRect.top - 5, r.width + 12, r.height + 10);
    });
    if (canFilter) c.filter = "none";
    // nothing above the fixed nav (measured every frame: it hides and returns on scroll); fade just below it.
    // On mobile the copy sits above this box, so the box top is the limit there.
    const safeTop = nav ? Math.min(h, Math.max(0, nav.getBoundingClientRect().bottom - rootRect.top + 8)) : 0;
    c.clearRect(0, 0, w, safeTop);
    const fade = c.createLinearGradient(0, safeTop, 0, safeTop + 48);
    fade.addColorStop(0, "rgba(0,0,0,1)");
    fade.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = fade;
    c.fillRect(0, safeTop, w, 48);
    c.globalCompositeOperation = "source-over";
  }

  const pxPerUnit = () => o.stack.getBoundingClientRect().height * o.unit;

  function frame(now: number) {
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    clock += dt;
    rootRect = o.root.getBoundingClientRect();
    const u = pxPerUnit();
    emit(dt, o.getProgress(), u);
    step(dt, u);
    draw(u);
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (raf || !onScreen || document.hidden) return;
    if (ignitedAt < 0) ignitedAt = clock;
    last = 0;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
  }

  /** Reduced motion: one deterministic still — glowing coal and a settled wisp. */
  function still() {
    measure();
    rnd = mulberry32(7);
    puffs = [];
    sparks = [];
    carry = { vent: 0, bowl: 0, tip: 0, spark: 0 };
    const u = pxPerUnit();
    for (let i = 0; i < 180; i++) {
      emit(1 / 30, o.getProgress(), u);
      step(1 / 30, u);
    }
    draw(u);
  }

  const ro = new ResizeObserver(() => (o.reduced ? still() : measure()));
  ro.observe(o.root);
  const io = new IntersectionObserver((entries) => {
    onScreen = entries[0]?.isIntersecting ?? false;
    if (o.reduced) return;
    if (onScreen) start();
    else stop();
  });
  io.observe(o.root);
  const onVis = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVis);

  measure();
  if (o.reduced) requestAnimationFrame(() => requestAnimationFrame(still));

  return {
    dispose() {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    },
  };
}
