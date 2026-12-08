"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { atmosphere, onReady } from "@/lib/atmosphere";
import { cancelScene, smoothstep } from "@/lib/scene";
import { ease, media, pinLength } from "@/config/motion";
import { business, copy } from "@/config/business";
import { imagery } from "@/config/imagery";
import { drawChingari, mulberry32, seedChingari, SPARK_CORE, SPARK_TRAIL, type Chingari } from "@/lib/chingari";

function Chars({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span key={i} className="hero-char" data-char>
          <span className={className}>{c}</span>
        </span>
      ))}
    </>
  );
}

/** A short flame lick thrown by a crushed letter, just before the fall. */
type Lick = { el: HTMLElement; fx: number; h: number; at: number; seed: number };



function offsetWithin(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0,
    y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const section = sectionRef.current!;
    const canvas = canvasRef.current!;
    const { gsap, ScrollTrigger } = getGsap();
    const q = gsap.utils.selector(section);

    const mm = gsap.matchMedia();
    let disposeReady = () => {};

    mm.add(
      { desktop: media.desktop, mobile: media.mobile, reduce: media.reduce },
      (ctx) => {
        const { desktop, reduce } = ctx.conditions as Record<string, boolean>;
        if (reduce) {
          q(".hero-line").forEach((l) => l.classList.add("is-open"));
          return;
        }

        const chars = q("[data-char]") as HTMLElement[];
        const whiteInner = q("[data-line='white'] [data-char] > span");
        const fogInner = q("[data-line='fog'] [data-char] > span");
        const fogOuter = q("[data-line='fog'] [data-char]") as HTMLElement[];
        const whiteOuter = q("[data-line='white'] [data-char]") as HTMLElement[];
        // Entrance and scroll animate separate layers so they never fight over
        // the same element (entrance: inner, scroll: outer).
        const theWord = q("[data-the-in]");
        const theOuter = q("[data-the]");
        const meta = q("[data-meta]");
        const metaOut = q("[data-meta-out]");
        const press = q("[data-press]");
        const after = q("[data-after]");
        const bgIn = q("[data-hero-bg-in]");
        const bgOut = q("[data-hero-bg]");
        const afterScene = q("[data-after-scene]");
        const afterImg = q("[data-after-img]");
        const afterArch = q("[data-after-arch]");
        const afterLines = q("[data-after-line]");
        const afterGem = q("[data-after-gem]");
        const afterBands = q("[data-after-band]") as HTMLElement[];

        // ---------------- ENTRANCE ----------------
        gsap.set(whiteInner, { yPercent: 118 });
        gsap.set(fogInner, { y: () => -window.innerHeight * 1.1 });
        gsap.set(theWord, { yPercent: 100, autoAlpha: 0 });
        gsap.set(meta, { autoAlpha: 0, y: 18 });
        gsap.set(bgIn, { autoAlpha: 0, scale: 1.12 });

        const entrance = gsap.timeline({
          paused: true,
          onComplete: () => q("[data-line='white']")[0]?.classList.add("is-open"),
        });
        entrance
          .to(bgIn, { autoAlpha: 1, scale: 1, duration: 2.6, ease: "sine.out" }, 0)
          .to(theWord, { yPercent: 0, autoAlpha: 1, duration: 1.1, ease: ease.out }, 0)
          .to(whiteInner, { yPercent: 0, duration: 1.5, ease: ease.out, stagger: 0.07 }, 0.1)
          .to(atmosphere, { density: 0.5, duration: 2, ease: "sine.inOut" }, 0);

        // FOG letters fall and settle with an impact squash.
        const order = [1, 0, 2];
        order.forEach((idx, n) => {
          const inner = fogInner[idx];
          if (!inner) return;
          const at = 0.55 + n * 0.16;
          entrance
            .to(inner, { y: 0, duration: 0.62, ease: "power3.in" }, at)
            .to(inner, { scaleY: 0.82, scaleX: 1.07, duration: 0.07, ease: "power1.out", transformOrigin: "50% 100%" }, at + 0.62)
            .to(inner, { scaleY: 1, scaleX: 1, duration: 0.9, ease: ease.settle }, at + 0.69);
        });
        entrance.to(meta, { autoAlpha: 1, y: 0, duration: 1, ease: ease.out, stagger: 0.08 }, 1.2);

        disposeReady = onReady(() => entrance.play());

        // ---------------- CHINGARI (dust + sparks) ----------------
        const g2d = canvas.getContext("2d");
        const dpr = desktop ? Math.min(window.devicePixelRatio || 1, 2) : 1;
        let particles: Chingari[] = [];
        let licks: Lick[] = [];
        let W = 0,
          H = 0;

        const build = () => {
          W = section.clientWidth;
          H = section.clientHeight;
          canvas.width = Math.round(W * dpr);
          canvas.height = Math.round(H * dpr);
          canvas.style.width = W + "px";
          canvas.style.height = H + "px";
          const rand = mulberry32(7);
          const origins = chars.map((c) => ({ ...offsetWithin(c, section), w: c.offsetWidth, h: c.offsetHeight }));
          // mobile: fewer particles, same timing
          particles = seedChingari(rand, origins, {
            per: desktop ? 26 : 10,
            spreadX: W * 0.35,
            spreadY: H * 0.55,
            lateEvery: desktop ? 14 : 7,
          });
          // a few letters (not all) throw a flame lick on the crush
          const pick = desktop ? [1, 4, 6] : [1, 6];
          licks = pick
            .filter((i) => origins[i])
            .map((i, k) => {
              const o = origins[i];
              return { el: chars[i], fx: 0.35 + rand() * 0.3, h: o.h * (0.3 + rand() * 0.12), at: 0.31 + k * 0.022, seed: rand() * 100 };
            });
        };

        const drawLick = (l: Lick, p: number) => {
          if (!g2d) return;
          const t = (p - l.at) / 0.045; // gone in a fraction of the scroll
          if (t <= 0 || t >= 1) return;
          const f = Math.sin(Math.PI * t);
          // live position: the letter is squashed by now, so read its transformed box
          const box = l.el.getBoundingClientRect();
          const sec = section.getBoundingClientRect();
          const x = box.left - sec.left + box.width * l.fx;
          // all-caps at line-height 0.8: the cap top is the top of the box
          const y = box.top - sec.top + box.height * 0.03;
          const lh = l.h * f * (0.85 + 0.15 * Math.sin(l.seed + p * 900)); // under half a letter tall
          const lw = 1.6 + 1.6 * f;
          const sway = Math.sin(l.seed + t * 6) * lw;
          const grad = g2d.createLinearGradient(x, y, x, y - lh);
          grad.addColorStop(0, SPARK_CORE);
          grad.addColorStop(0.45, SPARK_TRAIL);
          grad.addColorStop(1, "rgba(196,90,42,0)");
          g2d.globalCompositeOperation = "lighter";
          g2d.globalAlpha = 0.9 * f;
          g2d.fillStyle = grad;
          g2d.beginPath();
          g2d.moveTo(x - lw, y);
          g2d.quadraticCurveTo(x - lw * 0.6, y - lh * 0.5, x + sway, y - lh);
          g2d.quadraticCurveTo(x + lw * 0.6, y - lh * 0.5, x + lw, y);
          g2d.closePath();
          g2d.fill();
          g2d.globalAlpha = 1;
          g2d.globalCompositeOperation = "source-over";
        };

        const drawDust = (p: number) => {
          if (!g2d) return;
          g2d.setTransform(dpr, 0, 0, dpr, 0, 0);
          g2d.clearRect(0, 0, W, H);
          if (p < 0.3 || p > 0.95) return;
          for (const l of licks) drawLick(l, p);
          // burst runs from the break (0.36) to just after the afterline lands (0.95)
          drawChingari(g2d, particles, (p - 0.36) / 0.59);
        };

        // ---------------- SCROLL: PRESS → CRUSH → FALL → WHITEOUT ----------------
        const rand = mulberry32(42);
        const fallData = chars.map(() => ({
          y: 0.55 + rand() * 0.45,
          x: (rand() - 0.5) * 0.24,
          r: (rand() < 0.5 ? -1 : 1) * (25 + rand() * 95),
        }));

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: `+=${desktop ? pinLength.hero.desktop : pinLength.hero.mobile}%`,
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onEnterBack: () => cancelScene(),
            onRefresh: () => build(),
            onUpdate: (self) => {
              const p = self.progress;
              if (p > 0.001 && entrance.progress() < 1) entrance.progress(1);
              atmosphere.density = 0.5 + 0.45 * smoothstep(0.3, 0.75, p) - 0.55 * smoothstep(0.82, 1, p);
              atmosphere.white = 0.92 * smoothstep(0.6, 0.8, p) * (1 - smoothstep(0.84, 0.98, p));
              atmosphere.tint = 0.15 + 0.3 * smoothstep(0.3, 0.9, p);
              atmosphere.version++;
              drawDust(p);
            },
          },
        });

        // the room recedes behind the type, then disappears into the whiteout
        tl.to(bgOut, { scale: 1.16, yPercent: 4, duration: 0.6 }, 0)
          .to(bgOut, { autoAlpha: 0, duration: 0.18 }, 0.58);

        tl.to(metaOut, { autoAlpha: 0, y: -24, duration: 0.12, stagger: 0.01 }, 0.01)
          .to(theOuter, { scaleY: 0, autoAlpha: 0, transformOrigin: "50% 100%", duration: 0.1 }, 0.04)
          // the press: a hairline sweeps in, then descends through the type
          .fromTo(press, { scaleX: 0, autoAlpha: 1 }, { scaleX: 1, duration: 0.08, ease: "power2.out" }, 0.04)
          .fromTo(press, { yPercent: 0 }, { yPercent: 100, duration: 0.3, ease: "power1.in" }, 0.1)
          .to(whiteOuter, {
            scaleY: 0.34,
            scaleX: 1.14,
            skewX: () => gsap.utils.random(-6, 6),
            duration: 0.14,
            ease: "power3.in",
            stagger: { each: 0.008, from: "center" },
          }, 0.12)
          .to(fogOuter, {
            scaleY: 0.3,
            scaleX: 1.16,
            skewX: () => gsap.utils.random(-6, 6),
            duration: 0.14,
            ease: "power3.in",
            stagger: { each: 0.01, from: "center" },
          }, 0.26)
          .to(press, { autoAlpha: 0, duration: 0.05 }, 0.4);

        // break & fall
        chars.forEach((c, i) => {
          const f = fallData[i];
          const lineDelay = c.closest("[data-line='fog']") ? 0.05 : 0;
          tl.to(c, {
            y: () => window.innerHeight * f.y,
            x: () => window.innerWidth * f.x,
            rotation: f.r,
            scaleY: 0.7,
            duration: 0.34,
            ease: ease.fall,
          }, 0.38 + lineDelay + Math.abs(i - chars.length / 2) * 0.012);
          tl.to(c, { autoAlpha: 0, duration: 0.14 }, 0.58 + lineDelay + Math.abs(i - chars.length / 2) * 0.012);
        });

        // AFTERLINE SCENE: as the whiteout clears, hills surface through the
        // haze and a hairline doorway draws itself around the closing line.
        tl.fromTo(afterScene, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.14 }, 0.8)
          .fromTo(afterImg, { scale: 1.14, yPercent: 5 }, { scale: 1, yPercent: 0, duration: 0.2, ease: "none" }, 0.8)
          .fromTo(afterArch, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.13, ease: ease.inOut }, 0.84)
          .fromTo(afterLines, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.1, ease: ease.out, stagger: 0.015 }, 0.88)
          .fromTo(afterGem, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.06 }, 0.93)
          .fromTo(
            afterBands,
            { xPercent: (i: number) => (i % 2 ? 9 : -9) },
            { xPercent: (i: number) => (i % 2 ? -3 : 3), duration: 0.2, ease: "none" },
            0.8,
          );

        tl.fromTo(after, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.12 }, 0.86)
          .to({}, { duration: 0.04 }, 0.96);

        build();
        drawDust(0);

        return () => {
          disposeReady();
          entrance.kill();
          g2d?.clearRect(0, 0, canvas.width, canvas.height);
        };
      },
    );

    // Fonts may change metrics → re-measure.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      disposeReady();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      className="relative flex h-svh min-h-[34rem] flex-col justify-end overflow-clip px-gutter pb-[clamp(2rem,6vh,4rem)] short-land:min-h-0 short-land:pb-5"
    >
      {/* Hookah photograph (licensed stock, not the store) graded into the palette. */}
      <div data-hero-bg aria-hidden className="pointer-events-none absolute inset-0 will-change-transform">
        <div data-hero-bg-in className="absolute inset-0">
          <Image
            src={imagery.hero.image}
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            placeholder="blur"
            sizes="100vw"
            className="grade-img object-cover object-[50%_60%] opacity-45 sm:opacity-70"
          />
          <div className="grade absolute inset-0" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_35%,transparent_20%,var(--color-obsidian)_85%)]" />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-obsidian via-obsidian/70 to-transparent" />
        </div>
      </div>

      {/* Afterline scene: revealed only by the scroll timeline (stays hidden
          under reduced motion, like the line itself). */}
      <div data-after-scene aria-hidden className="pointer-events-none invisible absolute inset-0 overflow-clip">
        <div
          data-after-img
          className="absolute inset-0 will-change-transform [mask-image:linear-gradient(to_bottom,transparent_0%,black_38%,black_72%,transparent_100%)]"
        >
          <Image
            src={imagery.afterline.image}
            alt={imagery.afterline.alt}
            fill
            placeholder="blur"
            sizes="100vw"
            className="grade-img object-cover object-[50%_70%] opacity-55 grayscale-[0.55]"
          />
          <div className="grade absolute inset-0" />
        </div>
        {/* haze: two soft bands drifting in opposite directions */}
        <div
          data-after-band
          className="absolute inset-x-[-15%] top-[52%] h-[22%] bg-[radial-gradient(50%_50%_at_50%_50%,rgb(241_234_228/0.16),transparent_70%)] blur-2xl"
        />
        <div
          data-after-band
          className="absolute inset-x-[-15%] top-[66%] h-[18%] bg-[radial-gradient(50%_50%_at_50%_50%,rgb(196_165_140/0.14),transparent_70%)] blur-2xl"
        />
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_50%,rgb(8_7_8/0.62),transparent_75%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(130%_100%_at_50%_45%,transparent_45%,var(--color-obsidian)_100%)]" />

        {/* the doorway from the mark, drawn as a hairline around the line */}
        <svg
          viewBox="0 0 48 64"
          className="absolute top-1/2 left-1/2 h-[min(80svh,128vw)] w-auto -translate-x-1/2 -translate-y-1/2 overflow-visible [--gap:4.5rem] [mask-image:linear-gradient(to_bottom,black_calc(50%-var(--gap)-1rem),transparent_calc(50%-var(--gap)),transparent_calc(50%+var(--gap)),black_calc(50%+var(--gap)+1rem))] sm:[--gap:3.5rem]"
          fill="none"
        >
          <path
            data-after-arch
            d="M6 62V26C6 14 17 9 24 2C31 9 42 14 42 26V62"
            pathLength={1}
            strokeDasharray="1"
            stroke="var(--color-champagne)"
            strokeOpacity="0.5"
            strokeWidth="0.11"
           
          />
          <path
            data-after-gem
            d="M24 15.5L25.2 17L24 18.5L22.8 17Z"
            fill="var(--color-champagne)"
            className="drop-shadow-[0_0_10px_rgba(255,178,90,0.55)]"
          />
          <path data-after-line d="M-30 41H31" pathLength={1} strokeDasharray="1" stroke="var(--color-ivory)" strokeOpacity="0.22" strokeWidth="0.09" />
          <path data-after-line d="M17 48H78" pathLength={1} strokeDasharray="1" stroke="var(--color-ivory)" strokeOpacity="0.14" strokeWidth="0.09" />
          <path data-after-line d="M-20 55H36" pathLength={1} strokeDasharray="1" stroke="var(--color-ivory)" strokeOpacity="0.08" strokeWidth="0.09" />
        </svg>
      </div>

      <canvas ref={canvasRef} aria-hidden className="pointer-events-none absolute inset-0" />

      {/* Top meta */}
      <div className="pointer-events-none absolute inset-x-gutter top-[clamp(6rem,14vh,9rem)] flex items-start justify-end gap-6">
        <div data-meta-out className="hidden sm:block">
          <p data-meta className="eyebrow text-right">
            Hookah store
            <br />
            <span className="text-fg-subtle">Malviya Nagar, Jaipur</span>
          </p>
        </div>
      </div>

      <h1 id="hero-title" className="relative">
        <span className="sr-only">The White Fog — hookahs & accessories, {business.city}</span>
        <span aria-hidden className="relative block">
          {/* the press hairline travels the height of the composition */}
          <span className="pointer-events-none absolute inset-x-0 top-0 bottom-0 block">
            <span
              data-press
              className="invisible absolute inset-x-0 top-0 block h-full origin-left"
              style={{ transform: "translateY(0)" }}
            >
              <span className="absolute inset-x-0 top-0 block h-px bg-ivory shadow-[0_0_24px_4px_rgba(241,234,228,0.45)]" />
            </span>
          </span>

          <span
            data-the
            className="absolute top-0 left-[0.15em] z-10 block origin-bottom -translate-y-[62%] font-serif text-headline leading-none text-champagne italic"
          >
            <span data-the-in className="block">
              the
            </span>
          </span>
          <span
            data-line="white"
            className="hero-line hero-size font-display leading-[0.8] font-black text-ivory"
          >
            <Chars text="WHITE" />
          </span>
          <span
            data-line="fog"
            className="hero-size block font-display leading-[0.8] font-black sm:pl-[18%] lg:pl-[30%]"
          >
            <Chars text="FOG" className="text-champagne-metal" />
          </span>
        </span>
      </h1>

      <div className="relative mt-8 flex flex-col gap-6 short-land:mt-3 sm:flex-row sm:items-end sm:justify-between">
        <div data-meta-out className="sm:order-2">
          <p data-meta className="max-w-[22ch] font-serif text-lead text-fg-muted italic sm:text-right">
            {copy.tagline}
          </p>
        </div>
        <div data-meta-out className="self-start">
        <a
          data-meta
          href="#signature"
          className="group inline-flex min-h-11 items-center gap-4 text-small text-fg-muted transition-colors hover:text-ivory"
        >
          <span className="relative block h-10 w-px overflow-hidden bg-line-strong">
            <span className="absolute inset-x-0 top-0 block h-1/2 animate-[cue_2.2s_var(--ease-in-out-quart)_infinite] bg-champagne" />
          </span>
          <span className="font-display-text text-label">Scroll to explore</span>
        </a>
        </div>
      </div>

      <p
        data-after
        className="pointer-events-none invisible absolute inset-x-gutter top-1/2 -translate-y-1/2 text-center font-serif text-headline text-ivory italic"
      >
        {copy.heroAfterline}
      </p>
    </section>
  );
}
