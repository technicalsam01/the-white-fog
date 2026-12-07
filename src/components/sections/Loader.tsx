"use client";

import { useEffect, useRef, useState } from "react";
import { getGsap } from "@/lib/gsap";
import { signalReady } from "@/lib/atmosphere";
import { ease } from "@/config/motion";
import { LogoMark } from "@/components/brand/LogoMark";

const SEEN_KEY = "twf:intro-seen";
const MIN_MS = 900;
const MAX_MS = 1600;

/**
 * Minimal intro: monogram + counter driven by font loading.
 * Never blocks longer than MAX_MS, skippable, skipped on repeat visits and
 * for reduced-motion users. Content underneath is fully rendered (SSR), so
 * the loader is a visual curtain only.
 */
export function Loader() {
  const rootRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = rootRef.current!;
    const { gsap } = getGsap();
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let done = false;
    const finish = (instant: boolean) => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      document.documentElement.classList.remove("is-loading");
      if (instant) {
        setGone(true);
        signalReady();
        return;
      }
      gsap
        .timeline({ onComplete: () => setGone(true) })
        .to(root.querySelector("[data-mark]"), { yPercent: -110, duration: 0.7, ease: ease.inOut })
        .to(root.querySelector("[data-meta]"), { autoAlpha: 0, duration: 0.3 }, 0)
        .add(signalReady, 0.35)
        .to(root, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: ease.inOut }, 0.25);
    };

    if (seen || reduce) {
      finish(true);
      return;
    }

    const counter = { v: 0 };
    const t0 = performance.now();
    const fill = gsap.to(counter, {
      v: 90,
      duration: MAX_MS / 1000,
      ease: "power2.out",
      onUpdate: () => {
        const v = Math.round(counter.v);
        if (countRef.current) countRef.current.textContent = String(v).padStart(3, "0");
        if (barRef.current) barRef.current.style.transform = `scaleX(${counter.v / 100})`;
      },
    });

    const complete = () => {
      fill.kill();
      gsap.to(counter, {
        v: 100,
        duration: 0.35,
        ease: "power2.out",
        onUpdate: () => {
          if (countRef.current) countRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
          if (barRef.current) barRef.current.style.transform = `scaleX(${counter.v / 100})`;
        },
        onComplete: () => finish(false),
      });
    };

    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    let fired = false;
    const fire = () => {
      if (fired) return;
      fired = true;
      complete();
    };
    fontsReady.then(() => {
      const wait = Math.max(0, MIN_MS - (performance.now() - t0));
      setTimeout(fire, wait);
    });
    const cap = setTimeout(fire, MAX_MS);
    const skip = () => fire();
    window.addEventListener("keydown", skip, { once: true });
    root.addEventListener("pointerdown", skip, { once: true });

    return () => {
      clearTimeout(cap);
      fill.kill();
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (gone) return null;

  return (
    <div
      ref={rootRef}
      role="presentation"
      data-loader
      className="fixed inset-0 z-(--z-loader) flex cursor-pointer flex-col items-center justify-center bg-obsidian"
      style={{ clipPath: "inset(0 0 0% 0)" }}
    >
      <div className="overflow-clip">
        <div data-mark className="flex flex-col items-center gap-6">
          <LogoMark className="h-[clamp(5rem,14vw,8rem)] w-auto" strokeWidth={1.4} />
          <span className="flex flex-col items-center leading-none">
            <span className="font-serif text-[clamp(1.25rem,3vw,1.75rem)] leading-none text-champagne italic">the</span>
            <span className="font-display text-[clamp(2rem,6vw,3.25rem)] leading-[0.86] font-black tracking-[0.06em] text-ivory">
              WHITE FOG
            </span>
          </span>
        </div>
      </div>
      <div data-meta className="absolute inset-x-gutter bottom-10 flex items-end justify-between gap-6">
        <span className="eyebrow">Jaipur · Rajasthan</span>
        <div className="mx-6 hidden h-px flex-1 bg-line sm:block">
          <div ref={barRef} className="h-px origin-left scale-x-0 bg-champagne" />
        </div>
        <span ref={countRef} className="font-display text-title text-ivory tabular-nums" aria-hidden>
          000
        </span>
      </div>
      <span className="sr-only">Loading. Press any key to skip.</span>
    </div>
  );
}
