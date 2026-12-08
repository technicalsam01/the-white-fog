"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { copy } from "@/config/business";
import { imagery } from "@/config/imagery";
import { ease, media } from "@/config/motion";
import { drawChingari, mulberry32, seedChingari } from "@/lib/chingari";
import { RevealText } from "@/components/animations/RevealText";

const principles = [
  { k: "Glass", line: "Clear, weighty bases chosen to hold the light." },
  { k: "Metal", line: "Stems and trays with a finish worth touching." },
  { k: "Fit", line: "Every part seated true, from bowl to mouthpiece." },
];

/**
 * Story / manifesto. Words illuminate one by one as the paragraph is scrolled
 * (scrubbed, reversible). Copy is draft brand voice from config.
 */
export function Manifesto() {
  const textRef = useRef<HTMLParagraphElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = textRef.current!;
    const photo = photoRef.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { gsap, ScrollTrigger } = getGsap();
    // Editorial photograph: curtain-like mask reveal, then slow parallax.
    const photoCtx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: photo, start: "top 80%", once: true } })
        .fromTo(photo, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: ease.inOut })
        .fromTo("[data-photo-in]", { scale: 1.3 }, { scale: 1.08, duration: 2.2, ease: ease.out }, 0);
      gsap.fromTo(
        "[data-photo-px]",
        { yPercent: -6 },
        { yPercent: 6, ease: "none", scrollTrigger: { trigger: photo, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }, photo);
    // Entrance: one small burst of the Hero sparks from behind the first line, then nothing.
    const canvas = sparkRef.current!;
    const burst = { b: 0 };
    const sparkTween = gsap.to(burst, {
      b: 1,
      duration: 1.8,
      ease: "none",
      paused: true,
      onStart: () => {
        const g = canvas.getContext("2d");
        if (!g) return;
        const desktop = window.matchMedia(media.desktop).matches;
        const dpr = desktop ? Math.min(window.devicePixelRatio || 1, 2) : 1;
        const box = canvas.getBoundingClientRect();
        canvas.width = Math.round(box.width * dpr);
        canvas.height = Math.round(box.height * dpr);
        const first = el.querySelector<HTMLElement>(".mf-word")!;
        const top = first.getBoundingClientRect().top;
        const line = [...el.querySelectorAll<HTMLElement>(".mf-word")].filter((w) => Math.abs(w.getBoundingClientRect().top - top) < 4);
        const l = line[0].getBoundingClientRect();
        const r = line[line.length - 1].getBoundingClientRect();
        const origin = { x: l.left - box.left, y: l.top - box.top, w: r.right - l.left, h: l.height };
        const sparks = seedChingari(mulberry32(11), [origin], {
          per: desktop ? 22 : 9, // mobile: fewer, same timing
          spreadX: origin.w * 0.25,
          spreadY: origin.h * 2.5,
          lateEvery: 0,
        });
        const draw = () => {
          g.setTransform(dpr, 0, 0, dpr, 0, 0);
          g.clearRect(0, 0, box.width, box.height);
          drawChingari(g, sparks, burst.b);
        };
        sparkTween.eventCallback("onUpdate", draw);
        sparkTween.eventCallback("onComplete", () => g.clearRect(0, 0, canvas.width, canvas.height));
      },
    });
    const sparkTrigger = ScrollTrigger.create({ trigger: el, start: "top 78%", once: true, onEnter: () => sparkTween.play() });

    const words = el.querySelectorAll<HTMLElement>(".mf-word");
    const tween = gsap.to(words, {
      color: "#F1EAE4",
      stagger: 0.1,
      ease: "none",
      scrollTrigger: {
        trigger: el,
        start: "top 78%",
        end: "bottom 45%",
        scrub: 0.6,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      sparkTrigger.kill();
      sparkTween.kill();
      photoCtx.revert();
    };
  }, []);

  const words = copy.manifesto.split(" ");

  return (
    <div className="relative px-gutter py-section">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <p className="eyebrow">03 — Story</p>
          {/* TODO(client): the story copy (config/business.ts) is a draft until approved. */}
        </div>
        <div className="relative lg:col-span-9">
          {/* behind the first line: earlier in the DOM, and the paragraph is positioned above it */}
          <canvas ref={sparkRef} aria-hidden className="pointer-events-none absolute inset-x-0 -top-10 h-[calc(100%+2.5rem)] w-full lg:-top-24 lg:h-[calc(100%+6rem)]" />
          <h2 id="story-title" className="sr-only">
            Our story
          </h2>
          <p
            ref={textRef}
            className="relative font-serif text-[clamp(2rem,1.3rem+3.2vw,4.5rem)] leading-[1.08] tracking-[-0.01em]"
          >
            <span className="sr-only">{copy.manifesto}</span>
            <span aria-hidden>
              {words.map((w, i) => (
                <span key={i} className="mf-word">
                  {w}{" "}
                </span>
              ))}
            </span>
          </p>
        </div>
      </div>

      <div className="hairline mt-section" />

      <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-8">
        <figure className="lg:col-span-5 lg:col-start-2">
          <div
            ref={photoRef}
            className="relative aspect-[4/5] overflow-clip rounded-card"
            style={{ clipPath: "inset(0% 0% 0% 0%)" }}
          >
            <div data-photo-px className="absolute -inset-y-[8%] inset-x-0 will-change-transform">
              <div data-photo-in className="absolute inset-0 scale-[1.08]">
                <Image
                  src={imagery.story.image}
                  alt={imagery.story.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
                  className="grade-img object-cover"
                />
              </div>
            </div>
            <div aria-hidden className="grade absolute inset-0" />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-obsidian/70 via-transparent to-transparent" />
          </div>
          <figcaption className="mt-3 text-label text-fg-subtle">
            Mood reference, not our store · Photo:{" "}
            <a href={imagery.story.credit.url} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:text-ivory">
              {imagery.story.credit.creator} / {imagery.story.credit.source}
            </a>
          </figcaption>
        </figure>

      <ul className="grid gap-14 self-end lg:col-span-5 lg:col-start-8">
        {principles.map((p, i) => (
          <li key={p.k} className="group">
            <span className="eyebrow text-fg-subtle">0{i + 1}</span>
            <RevealText as="h3" mode="chars" className="mt-4 font-display text-headline font-black text-ivory">
              {p.k}
            </RevealText>
            <RevealText as="p" delay={0.2} className="mt-4 max-w-[28ch] text-body text-fg-muted">
              {p.line}
            </RevealText>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}
