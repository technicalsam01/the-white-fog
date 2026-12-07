"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { setScene } from "@/lib/scene";
import { media, pinLength } from "@/config/motion";
import type { SculptureController } from "@/components/signature/sculptureScene";
import type { ExplodedViewHandle } from "@/components/signature/ExplodedView";

// Gated code loads only when the page asks for it.
const ExplodedView = lazy(() => import("@/components/signature/ExplodedView").then((m) => ({ default: m.ExplodedView })));

/**
 * LEGAL GATE: the product exploded view only renders when the page passes
 * `product` (gate open, or local legal preview). Otherwise the abstract,
 * non-product sculpture below is shown.
 */
export type SignatureProduct = { preview: boolean; modelUrl: string | null } | null;

const productSteps = [
  { n: "01", title: "Assembled", body: "One object, one axis. Quiet from every angle." },
  { n: "02", title: "Separation", body: "Each part lifts away along the centre line." },
  { n: "03", title: "Anatomy", body: "Every part named, aligned on one axis, nothing hidden." },
  { n: "04", title: "Return", body: "Everything settles back into one. Nothing out of place." },
];

const abstractSteps = [
  { n: "01", title: "Assembled", body: "A single obsidian form. Quiet from every angle." },
  { n: "02", title: "Separation", body: "Layers lift and turn, revealing the seams between them." },
  { n: "03", title: "The core", body: "At the centre, a low burgundy light — the reason for the shape." },
  { n: "04", title: "Return", body: "Everything settles back into one. Nothing out of place." },
];


// Both step lists have the same length.
const STEP_COUNT = abstractSteps.length;

const labels = ["Crown", "Core", "Halo", "Base"];

/**
 * Signature exploded-view sequence. Three.js is imported only when the
 * section approaches the viewport. Product mode is legal-gated.
 */
export function Signature({ product }: { product: SignatureProduct }) {
  const productView = product !== null;
  const productUrl = product?.modelUrl ?? null;
  const steps = productView ? productSteps : abstractSteps;
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRefs = useRef<HTMLSpanElement[]>([]);
  const explodedRef = useRef<ExplodedViewHandle>(null);
  const [step, setStep] = useState(0);
  const [webgl, setWebgl] = useState<"pending" | "ready" | "fallback">("pending");

  useEffect(() => {
    const section = sectionRef.current!;
    const canvas = canvasRef.current;
    const { gsap, ScrollTrigger } = getGsap();
    const reduced = window.matchMedia(media.reduce).matches;
    const mobile = window.innerWidth < 1024;
    let ctrl: SculptureController | null = null;
    let disposed = false;
    let lastProgress = reduced ? 0.5 : 0;
    let activeNow = false;


    const hasWebGL = (() => {
      try {
        const c = document.createElement("canvas");
        return !!(c.getContext("webgl2") || c.getContext("webgl"));
      } catch {
        return false;
      }
    })();

    // Lazy-load three.js when within ~1 viewport (abstract mode only).
    const loadIO = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        loadIO.disconnect();
        if (!hasWebGL || !canvas) return setWebgl("fallback");
        import("@/components/signature/sculptureScene")
          .then(({ createSculpture }) => {
            if (disposed) return;
            ctrl = createSculpture(canvas, {
              mobile,
              reduced,
              labels: labelRefs.current,
              productModelUrl: productUrl,
            });
            ctrl.setProgress(lastProgress);
            ctrl.setActive(activeNow);
            setWebgl("ready");
          })
          .catch(() => setWebgl("fallback"));
      },
      { rootMargin: "100% 0px" },
    );
    if (!productView) loadIO.observe(section);

    // Only render while visible.
    const visIO = new IntersectionObserver((entries) => {
      activeNow = entries[0]?.isIntersecting ?? false;
      ctrl?.setActive(activeNow);
    });
    if (!productView) visIO.observe(section);

    const mm = gsap.matchMedia();
    mm.add({ desktop: media.desktop, mobile: media.mobile }, (ctx) => {
      const { desktop } = ctx.conditions as Record<string, boolean>;
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: `+=${desktop ? pinLength.signature.desktop : pinLength.signature.mobile}%`,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        onToggle: (self) => self.isActive && setScene({ density: 0.18, tint: 0.35 }),
        onUpdate: (self) => {
          lastProgress = self.progress;
          ctrl?.setProgress(self.progress);
          explodedRef.current?.setProgress(self.progress);
          setStep(Math.min(STEP_COUNT - 1, Math.floor(self.progress * STEP_COUNT * 0.999)));
        },
      });
    });

    return () => {
      disposed = true;
      loadIO.disconnect();
      visIO.disconnect();
      mm.revert();
      ctrl?.dispose();
    };
  }, [productView, productUrl]);

  return (
    <section
      ref={sectionRef}
      id="signature"
      aria-labelledby="signature-title"
      className="relative flex h-svh flex-col overflow-clip motion-reduce:h-auto motion-reduce:min-h-svh short-land:flex-row lg:flex-row"
    >
      <div className="relative z-10 flex flex-col justify-between px-gutter pt-24 pb-4 short-land:w-[48%] short-land:pt-20 short-land:pb-5 lg:w-[42%] lg:pt-36 lg:pb-16">
        <div>
          <p className="eyebrow">02 — Signature</p>
          <h2 id="signature-title" className="mt-5 font-display text-headline font-black">
            Anatomy
            <br />
            <span className="font-serif font-normal text-champagne normal-case italic">of quiet</span>
          </h2>
        </div>

        {/* Mobile: all steps share one grid cell, so the copy keeps the tallest step's height and the
            figure below never resizes or moves between steps. */}
        <ol className="mt-10 grid gap-3 motion-reduce:gap-6 short-land:mt-4 lg:mt-0">
          {steps.map((s, i) => {
            const on = i === step;
            return (
              <li
                key={s.n}
                aria-current={on ? "step" : undefined}
                className={`grid grid-cols-[3rem_1fr] border-t border-line pt-3 transition-opacity duration-(--duration-short) motion-safe:max-lg:[grid-area:1/1] motion-reduce:opacity-100 ${
                  on ? "opacity-100" : "opacity-35 motion-safe:max-lg:invisible"
                }`}
              >
                <span className="eyebrow pt-1">{s.n}</span>
                <div>
                  <h3 className="font-display-text text-lead font-bold text-ivory">{s.title}</h3>
                  <p
                    className={`text-small text-fg-muted transition-[max-height,opacity] duration-(--duration-short) motion-reduce:max-h-none motion-reduce:opacity-100 max-lg:max-h-none ${
                      on ? "max-h-24 opacity-100" : "max-h-0 overflow-hidden opacity-0"
                    }`}
                  >
                    {s.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="relative min-h-0 flex-1 motion-reduce:h-[60svh] motion-reduce:flex-none short-land:h-full lg:h-full motion-reduce:lg:h-svh motion-reduce:lg:flex-1">
        {productView ? (
          <Suspense fallback={null}>
            <ExplodedView ref={explodedRef} preview={product.preview} />
          </Suspense>
        ) : (
          <>
            {/* CSS fallback / placeholder while three.js loads */}
            <div
              aria-hidden
              className={`absolute inset-0 flex items-center justify-center transition-opacity duration-(--duration-base) ${
                webgl === "ready" ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="flex flex-col gap-1.5" style={{ transform: "perspective(900px) rotateX(18deg) rotateY(-24deg)" }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`h-[clamp(2.2rem,5vw,3.6rem)] w-[clamp(8rem,18vw,13rem)] rounded-md border border-line ${
                      i === 2 ? "bg-maroon" : "bg-charcoal"
                    }`}
                    style={{ transform: `translateX(${(i % 2 ? 1 : -1) * 8}px)` }}
                  />
                ))}
              </div>
            </div>
            <canvas
              ref={canvasRef}
              role="img"
              aria-label="An abstract obsidian sculpture of stacked slabs that separate to reveal a glowing burgundy core, then reassemble."
              className="absolute inset-0 h-full w-full"
            />
            {labels.map((l, i) => (
              <span
                key={l}
                ref={(el) => {
                  if (el) labelRefs.current[i] = el;
                }}
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 flex items-center gap-2 opacity-0 will-change-transform"
              >
                <span className="block h-px w-10 bg-champagne/70" />
                <span className="eyebrow text-ivory">{l}</span>
              </span>
            ))}
            <p className="eyebrow absolute top-24 right-gutter text-fg-subtle max-lg:hidden">
              {/* Legal gate: product mode only when approved */}
              Abstract brand sculpture
            </p>
          </>
        )}
      </div>
    </section>
  );
}
