"use client";

import { useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { setScene } from "@/lib/scene";
import { pinLength, media } from "@/config/motion";
import { ExplodedView, type ExplodedViewHandle } from "@/components/signature/ExplodedView";

const steps = [
  { n: "01", title: "The hookah", body: "Glass base, stem, tray, bowl, heat manager, hose and mouthpiece." },
  { n: "02", title: "Parts", body: "Every part comes apart for cleaning and can be replaced on its own." },
  { n: "03", title: "Anatomy", body: "Know the part you need? Ask us for one that fits your hookah." },
  { n: "04", title: "Assembled", body: "Back together and ready for the coal." },
];

const STEP_COUNT = steps.length;

/**
 * Signature exploded view of a hookah (layered renders, scrubbed by scroll).
 * Includes the coal layers and the ember / flame / smoke overlay.
 */
export function Signature() {
  const sectionRef = useRef<HTMLElement>(null);
  const explodedRef = useRef<ExplodedViewHandle>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const section = sectionRef.current!;
    const { gsap, ScrollTrigger } = getGsap();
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
          explodedRef.current?.setProgress(self.progress);
          setStep(Math.min(STEP_COUNT - 1, Math.floor(self.progress * STEP_COUNT * 0.999)));
        },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="signature"
      aria-labelledby="signature-title"
      className="relative flex h-svh flex-col overflow-clip motion-reduce:h-auto motion-reduce:min-h-svh short-land:flex-row lg:flex-row"
    >
      <div className="relative z-10 flex flex-col justify-between px-gutter pt-24 pb-4 short-land:w-[48%] short-land:pt-20 short-land:pb-5 lg:w-[42%] lg:pt-36 lg:pb-16">
        <div>
          <p className="eyebrow">02 — The hookah</p>
          <h2 id="signature-title" className="mt-5 font-display text-headline font-black">
            Anatomy
            <br />
            <span className="font-serif font-normal text-champagne normal-case italic">of a hookah</span>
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
        <ExplodedView ref={explodedRef} />
      </div>
    </section>
  );
}
