"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { ease } from "@/config/motion";
import type { Credit } from "@/config/imagery";

/**
 * One strictly aligned grid. Desktop: a wide card plus two narrow cards, then
 * three equal cards; every card has the same image height, so rows line up.
 * Mobile: one column of 4/5 cards, never taller than 70svh.
 * Subjects double as the shot list for the client's photographer.
 */
export const gallerySlots = [
  { subject: "Storefront", span: "md:col-span-6", sizes: "(min-width: 768px) 50vw, 100vw" },
  { subject: "Interior", span: "md:col-span-3", sizes: "(min-width: 768px) 25vw, 100vw" },
  { subject: "The bar", span: "md:col-span-3", sizes: "(min-width: 768px) 25vw, 100vw" },
  { subject: "Material detail", span: "md:col-span-4", sizes: "(min-width: 768px) 33vw, 100vw" },
  { subject: "Light study", span: "md:col-span-4", sizes: "(min-width: 768px) 33vw, 100vw" },
  { subject: "Night exterior", span: "md:col-span-4", sizes: "(min-width: 768px) 33vw, 100vw" },
] as const;

export type Frame = {
  title: string;
  image: { src: string; alt: string };
  credit?: Credit;
  /** Apply the site's colour grade (stock photography only). */
  graded: boolean;
  /** Route-served files bypass the image optimizer. */
  unoptimized?: boolean;
};

function CreditLine({ credit }: { credit: Credit }) {
  return (
    <span className="text-label text-fg-subtle">
      Photo:{" "}
      <a
        href={credit.url}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-line-strong underline-offset-4 hover:text-ivory"
      >
        {credit.creator} / {credit.source}
      </a>
    </span>
  );
}

/**
 * @param frames  photographs, in slot order; missing slots show a placeholder.
 * @param pending true while frames are still loading: placeholders stay blank.
 */
export function FrameGrid({ frames, pending = false }: { frames: Frame[]; pending?: boolean }) {
  const rootRef = useRef<HTMLUListElement>(null);
  const ready = !pending;

  useEffect(() => {
    if (!ready) return;
    const root = rootRef.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { gsap } = getGsap();
    // Clip + scale reveal only: it never moves a card out of its row.
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-frame]", root).forEach((frame) => {
        const inner = frame.querySelector("[data-frame-inner]");
        gsap
          .timeline({ scrollTrigger: { trigger: frame, start: "top 85%", once: true } })
          .fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: ease.inOut })
          .fromTo(inner, { scale: 1.35 }, { scale: 1, duration: 1.8, ease: ease.out }, 0);
      });
    }, root);

    // Pointer light on hover (fine pointers only)
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-frame]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    if (fine) root.addEventListener("pointermove", onMove);
    return () => {
      ctx.revert();
      root.removeEventListener("pointermove", onMove);
    };
  }, [ready]);

  return (
    <ul ref={rootRef} className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-x-6 md:gap-y-10">
      {gallerySlots.map((slot, i) => {
        const asset = frames[i];
        const n = String(i + 1).padStart(2, "0");
        return (
          <li key={slot.subject} className={`min-w-0 ${slot.span}`}>
            <figure>
              <div
                data-frame
                className="group relative aspect-[4/5] max-h-[70svh] w-full overflow-clip rounded-card md:aspect-auto md:h-[clamp(18rem,32vw,32rem)]"
                style={{ clipPath: "inset(0% 0% 0% 0%)" }}
              >
                <div data-frame-inner className="absolute inset-0 will-change-transform">
                  {asset ? (
                    <>
                      <Image
                        src={asset.image.src}
                        alt={asset.image.alt}
                        fill
                        unoptimized={asset.unoptimized}
                        sizes={slot.sizes}
                        className={`object-cover transition-[scale,filter] duration-(--duration-base) ease-(--ease-out-expo) group-hover:scale-[1.04] ${
                          asset.graded ? "grade-img group-hover:saturate-[0.85]" : ""
                        }`}
                      />
                      {asset.graded && (
                        <div aria-hidden className="grade absolute inset-0 transition-opacity duration-(--duration-base) group-hover:opacity-60" />
                      )}
                      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-obsidian/50 via-transparent to-transparent" />
                    </>
                  ) : (
                    <div className="frame-texture absolute inset-0">
                      {/* corner registration marks */}
                      <span className="absolute top-4 left-4 h-4 w-4 border-t border-l border-champagne/50" />
                      <span className="absolute top-4 right-4 h-4 w-4 border-t border-r border-champagne/50" />
                      <span className="absolute bottom-4 left-4 h-4 w-4 border-b border-l border-champagne/50" />
                      <span className="absolute right-4 bottom-4 h-4 w-4 border-r border-b border-champagne/50" />
                      {!pending && (
                        <>
                          <span className="absolute top-8 left-8 font-display text-[clamp(3rem,5vw,4.5rem)] leading-none font-black text-outline">
                            {n}
                          </span>
                          <span className="absolute inset-x-8 bottom-8 font-serif text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] leading-none text-ivory/70 italic">
                            {slot.subject}
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-(--duration-short) group-hover:opacity-100"
                  style={{
                    background: "radial-gradient(40% 40% at var(--mx,50%) var(--my,50%), rgb(241 234 228 / 0.14), transparent 70%)",
                  }}
                />
              </div>
              {!pending && (
                <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line pt-3">
                  <span className="font-display-text text-label font-semibold text-ivory">
                    {n} — {asset?.title ?? slot.subject}
                  </span>
                  {asset?.credit && <CreditLine credit={asset.credit} />}
                </figcaption>
              )}
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
