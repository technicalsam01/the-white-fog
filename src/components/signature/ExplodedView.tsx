"use client";

import Image from "next/image";
import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type CSSProperties } from "react";
import { getGsap } from "@/lib/gsap";
import { media } from "@/config/motion";
import { createAtmosphereFx, type FxManifest } from "@/components/signature/atmosphereFx";

/**
 * EXPLODED VIEW — layered transparent renders of ONE model.
 *
 * Every layer is a full frame (same size, camera and lighting), so stacking
 * them reproduces the assembled object exactly; moving a layer by a percentage
 * of its own size explodes it along the shared axis. To swap in a new model,
 * replace the files in legal-review/exploded-view and its manifest.json.
 *
 * LEGAL: only mounted when legalGates.productVisualization is open, or in
 * local legal preview. Files are served by app/legal-review/[...path]. All
 * descriptive text (labels, accessible name) comes from the gated manifest so
 * none of it ships in the public bundle.
 */
const BASE_URL = "/legal-review/exploded-view";

type Group = "lid" | "bowl" | "tray" | "stem" | "base" | "hose" | "mouthpiece";
type Side = "left" | "right";
type Pt = { x: number; y: number };

type Manifest = {
  frame: { width: number; height: number };
  axisX: number;
  parts: string[];
  anchors: Record<Group, Pt>;
  edges: Record<Group, { l: number; r: number }>;
  bounds: Record<Group, { x0: number; y0: number; x1: number; y1: number }>;
  joints: { port: Pt; mouthpieceBase: Pt };
  ariaLabel: string;
  labels: Partial<Record<Group, string>>;
  /** Emitter points for the ember / smoke overlay (optional). */
  effects?: FxManifest;
  /** Extra non-labelled layers (named only in the gated manifest) and the part they move with. */
  extraLayers?: Record<string, { group: Group; glow?: boolean }>;
};

/** Layer → movement group and label side. Order comes from manifest.parts. */
const layerSpec: Record<string, { group: Group; side?: Side }> = {
  downstem: { group: "stem" },
  base: { group: "base", side: "left" },
  stem: { group: "stem", side: "left" },
  hose: { group: "hose", side: "right" },
  mouthpiece: { group: "mouthpiece", side: "right" },
  tray: { group: "tray", side: "left" },
  bowl: { group: "bowl", side: "left" },
  lid: { group: "lid", side: "left" },
};

/** Exploded offsets as fractions of the frame. Top parts lift first. */
const explode: Record<Group, Pt> = {
  lid: { x: 0, y: -0.17 },
  bowl: { x: 0, y: -0.115 },
  tray: { x: 0, y: -0.06 },
  stem: { x: 0, y: 0 },
  base: { x: 0, y: 0.075 },
  hose: { x: 0.05, y: 0.05 },
  mouthpiece: { x: 0.085, y: -0.03 },
};
const liftOrder: Group[] = ["lid", "bowl", "tray", "base", "hose", "mouthpiece"];

export type ExplodedViewHandle = { setProgress: (p: number) => void };

export const ExplodedView = forwardRef<ExplodedViewHandle, { preview: boolean }>(function ExplodedView(
  { preview },
  ref,
) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLCanvasElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const progressRef = useRef(0);
  const [manifest, setManifest] = useState<Manifest | null>(null);
  const [failed, setFailed] = useState(false);

  useImperativeHandle(ref, () => ({
    setProgress(p: number) {
      progressRef.current = p;
      const tl = tlRef.current;
      if (!tl) return;
      getGsap().gsap.to(tl, { progress: p, duration: 0.5, ease: "power3.out", overwrite: true });
    },
  }));

  useEffect(() => {
    let alive = true;
    fetch(`${BASE_URL}/manifest.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((m: Manifest) => alive && setManifest(m))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!manifest) return;
    const root = rootRef.current!;
    const { gsap } = getGsap();
    const mm = gsap.matchMedia();

    // Every branch needs a condition: matchMedia skips the callback when none match.
    mm.add({ desktop: "(min-width: 1024px)", mobile: "(max-width: 1023px)", reduce: media.reduce }, (ctx) => {
      const { desktop, reduce } = ctx.conditions as Record<string, boolean>;
      // Mobile: less sideways travel, and a smaller diagram, so labels stay clear of the parts and the screen edges.
      const kx = desktop ? 1 : 0.4;
      const ky = desktop ? 1 : 0.85;
      const scaleTo = desktop ? 0.84 : 0.74;
      const q = gsap.utils.selector(root);
      const groupEls = (g: Group) => q(`[data-group='${g}']`);
      const { port, mouthpieceBase: mb } = manifest.joints;
      const off = (g: Group) => ({ x: explode[g].x * kx, y: explode[g].y * ky });

      const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" } });

      // 0 → 0.12 hold assembled · 0.12 → 0.5 separate · 0.5 → 0.8 anatomy · 0.8 → 1 return
      // Mobile: shrink in step with the lift (same start, duration, ease) so no part rises above
      // the frame mid-separation and into the copy above it.
      tl.to(q("[data-stack]"), { scale: scaleTo, duration: desktop ? 0.38 : 0.3 }, 0.12);
      liftOrder.forEach((g, i) => {
        const o = off(g);
        tl.to(groupEls(g), { xPercent: o.x * 100, yPercent: o.y * 100, duration: 0.3 }, 0.12 + i * 0.016);
      });
      tl.fromTo(q("[data-axis]"), { scaleY: 0, autoAlpha: 0 }, { scaleY: 1, autoAlpha: 1, duration: 0.26 }, 0.24);

      // connector lines follow the joints they bridge (same timing + ease as the parts)
      const h = off("hose");
      const m = off("mouthpiece");
      const hoseEnd = { x: mb.x, y: mb.y + 0.006 };
      tl.fromTo(q("[data-joint='port']"), { attr: { x1: port.x, y1: port.y, x2: port.x, y2: port.y } }, { attr: { x2: port.x + h.x, y2: port.y + h.y }, duration: 0.3 }, 0.12 + 4 * 0.016)
        .fromTo(
          q("[data-joint='tip']"),
          { attr: { x1: hoseEnd.x, y1: hoseEnd.y, x2: mb.x, y2: mb.y } },
          { attr: { x1: hoseEnd.x + h.x, y1: hoseEnd.y + h.y, x2: mb.x + m.x, y2: mb.y + m.y }, duration: 0.3 },
          0.12 + 4 * 0.016,
        )
        .fromTo(q("[data-joint]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, 0.3)
        .fromTo(q("[data-label]"), { autoAlpha: 0, x: (_, el: HTMLElement) => (el.dataset.side === "left" ? 12 : -12) }, { autoAlpha: 1, x: 0, duration: 0.1, stagger: 0.012, ease: "power2.out" }, 0.44);

      // return
      tl.to(q("[data-label]"), { autoAlpha: 0, duration: 0.06 }, 0.78)
        .to(q("[data-joint]"), { autoAlpha: 0, duration: 0.06 }, 0.8)
        .to(q("[data-axis]"), { autoAlpha: 0, scaleY: 0, duration: 0.14 }, 0.8)
        .to(q("[data-layer]"), { xPercent: 0, yPercent: 0, duration: 0.18 }, 0.82)
        .to(q("[data-stack]"), { scale: 1, duration: 0.18 }, 0.82);

      tlRef.current = tl;
      // Reduced motion: a still, fully labelled exploded diagram.
      tl.progress(reduce ? 0.62 : progressRef.current);
      return () => {
        tlRef.current = null;
        tl.kill();
      };
    });

    return () => mm.revert();
  }, [manifest]);

  // Ember, flame and smoke overlay. Reads emitter markers that ride inside the part layers.
  useEffect(() => {
    if (!manifest?.effects) return;
    const root = rootRef.current!;
    const q = (sel: string) => root.querySelector<HTMLElement>(sel)!;
    const reduced = window.matchMedia(media.reduce).matches;
    const fx = createAtmosphereFx({
      canvas: fxRef.current!,
      root,
      stack: q("[data-stack]"),
      embers: [...root.querySelectorAll<HTMLElement>("[data-fx='ember']")],
      vent: q("[data-fx='vent']"),
      bowl: q("[data-fx='bowl']"),
      tip: q("[data-fx='tip']"),
      glowLayers: [...root.querySelectorAll<HTMLElement>("[data-glow]")],
      unit: manifest.effects.unit,
      // reduced motion shows the still anatomy frame (timeline progress 0.62)
      getProgress: () => (reduced ? 0.62 : progressRef.current),
      reduced,
    });
    return () => fx.dispose();
  }, [manifest]);

  if (failed) return null;

  // Visible product box (all parts, hose and mouthpiece included), as fractions of the frame.
  // Mobile centres this box, not the transparent frame, and scales around its centre.
  const box = manifest
    ? Object.values(manifest.bounds).reduce(
        (a, b) => ({ x0: Math.min(a.x0, b.x0), y0: Math.min(a.y0, b.y0), x1: Math.max(a.x1, b.x1), y1: Math.max(a.y1, b.y1) }),
        { x0: 1, y0: 1, x1: 0, y1: 0 },
      )
    : null;
  const productCenter = box ? { x: (box.x0 + box.x1) / 2, y: (box.y0 + box.y1) / 2 } : { x: 0.5, y: 0.5 };
  const frameVars = {
    "--product-shift": `${(0.5 - productCenter.x) * 100}%`,
    "--product-origin": `${productCenter.x * 100}% ${productCenter.y * 100}%`,
  } as CSSProperties;

  return (
    <div ref={rootRef} className="absolute inset-0 flex items-center justify-center [container-type:size] max-lg:px-14 max-lg:py-3 lg:px-8 lg:pt-36 lg:pb-8">
      <div
        role="img"
        aria-label={manifest?.ariaLabel ?? "Loading exploded view"}
        className="relative aspect-[7/12] h-[min(100cqh,calc(100cqw*12/7))] w-[min(100cqw,calc(100cqh*7/12))] max-lg:translate-x-[var(--product-shift)]"
        style={frameVars}
      >
        {manifest && (
          <div data-stack className="absolute inset-0 origin-center max-lg:origin-[var(--product-origin)]">
            {/* central axis */}
            <span
              data-axis
              aria-hidden
              className="invisible absolute top-[-4%] bottom-[-4%] w-px origin-center bg-[repeating-linear-gradient(to_bottom,rgb(196_165_140/0.55)_0_6px,transparent_6px_12px)]"
              style={{ left: `${manifest.axisX * 100}%` }}
            />
            <svg aria-hidden className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1 1" preserveAspectRatio="none">
              <line data-joint="port" x1="0" y1="0" x2="0" y2="0" className="invisible" stroke="rgb(196 165 140 / 0.6)" strokeWidth={1} vectorEffect="non-scaling-stroke" strokeDasharray="3 4" />
              <line data-joint="tip" x1="0" y1="0" x2="0" y2="0" className="invisible" stroke="rgb(196 165 140 / 0.6)" strokeWidth={1} vectorEffect="non-scaling-stroke" strokeDasharray="3 4" />
            </svg>

            {manifest.parts.map((id) => {
              const spec = layerSpec[id] ?? manifest.extraLayers?.[id];
              if (!spec) return null;
              const side = "side" in spec ? spec.side : undefined;
              const glow = "glow" in spec && spec.glow;
              const text = side ? manifest.labels[spec.group] : undefined;
              const label = text && side ? { text, side } : null;
              const anchor = manifest.anchors[spec.group];
              const edge = manifest.edges[spec.group];
              return (
                <div
                  key={id}
                  data-layer
                  data-group={spec.group}
                  data-glow={glow ? "" : undefined}
                  className={`pointer-events-none absolute inset-0 will-change-transform ${glow ? "opacity-60" : ""}`}
                >
                  <Image
                    src={`${BASE_URL}/${id}.webp`}
                    alt=""
                    fill
                    unoptimized
                    draggable={false}
                    sizes="(min-width: 1024px) 40vw, 60vw"
                    className="object-contain select-none"
                  />
                  {label && anchor && edge && (
                    // Outer span positions (CSS translate); inner span is what GSAP animates.
                    <span
                      aria-hidden
                      className={`absolute -translate-y-1/2 ${label.side === "left" ? "-translate-x-full" : ""}`}
                      style={{
                        left: `${(label.side === "left" ? edge.l : edge.r) * 100}%`,
                        top: `${anchor.y * 100}%`,
                      }}
                    >
                      <span
                        data-label
                        data-side={label.side}
                        className={`invisible flex items-center gap-2 whitespace-nowrap ${
                          label.side === "left" ? "flex-row" : "flex-row-reverse"
                        }`}
                      >
                        <span className="eyebrow text-[0.58rem] text-ivory max-lg:[letter-spacing:0.12em] lg:text-label">{label.text}</span>
                        <span className="block h-px w-6 bg-champagne/70 lg:w-12" />
                        <span className="block h-1.5 w-1.5 rounded-full bg-champagne" />
                      </span>
                    </span>
                  )}
                </div>
              );
            })}

            {/* Effect emitters: invisible points that move with their part. */}
            {manifest.effects && (
              <>
                <div data-layer data-group="lid" aria-hidden className="pointer-events-none absolute inset-0">
                  {manifest.effects.embers.map((p, i) => (
                    <span key={i} data-fx="ember" className="absolute size-px" style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }} />
                  ))}
                  <span data-fx="vent" className="absolute size-px" style={{ left: `${manifest.effects.vent.x * 100}%`, top: `${manifest.effects.vent.y * 100}%` }} />
                </div>
                <div data-layer data-group="bowl" aria-hidden className="pointer-events-none absolute inset-0">
                  <span data-fx="bowl" className="absolute size-px" style={{ left: `${manifest.effects.bowl.x * 100}%`, top: `${manifest.effects.bowl.y * 100}%` }} />
                </div>
                <div data-layer data-group="mouthpiece" aria-hidden className="pointer-events-none absolute inset-0">
                  <span data-fx="tip" className="absolute size-px" style={{ left: `${manifest.effects.tip.x * 100}%`, top: `${manifest.effects.tip.y * 100}%` }} />
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Ember / smoke overlay: purely visual, never intercepts input or shifts layout. */}
      {manifest?.effects && <canvas ref={fxRef} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />}

      {preview && (
        <p className="absolute top-24 right-gutter rounded-pill border border-champagne/60 bg-obsidian/70 px-3 py-1.5 text-label font-semibold text-champagne max-lg:top-auto max-lg:bottom-2 max-lg:left-gutter max-lg:right-auto">
          Legal preview — not for publication
        </p>
      )}
    </div>
  );
});
