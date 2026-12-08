"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import { ease } from "@/config/motion";
import type { Credit } from "@/config/imagery";

/**
 * One strictly aligned grid. Desktop: a wide card plus two narrow cards, then
 * three equal cards; every card has the same image height, so rows line up.
 * Mobile: one column of 4/5 cards, never taller than 70svh.
 */
export const gridSlots = [
  { span: "md:col-span-6", sizes: "(min-width: 768px) 50vw, 100vw" },
  { span: "md:col-span-3", sizes: "(min-width: 768px) 25vw, 100vw" },
  { span: "md:col-span-3", sizes: "(min-width: 768px) 25vw, 100vw" },
  { span: "md:col-span-4", sizes: "(min-width: 768px) 33vw, 100vw" },
  { span: "md:col-span-4", sizes: "(min-width: 768px) 33vw, 100vw" },
  { span: "md:col-span-4", sizes: "(min-width: 768px) 33vw, 100vw" },
];

/** Four portrait cards: one row on large screens, two by two on tablets. */
export const quadSlots = [0, 1, 2, 3].map(() => ({ span: "md:col-span-6 lg:col-span-3", sizes: "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" }));

export type Frame = {
  title: string;
  /** Short line under the title. */
  note?: string;
  image: { src: string | StaticImageData; alt: string };
  /** "contain": a cut-out render shown whole on the textured card, not cropped. */
  fit?: "cover" | "contain";
  /** CSS object-position for cover images (crop focus). */
  position?: string;
  credit?: Credit;
  /** Apply the site's colour grade (stock photography only). */
  graded: boolean;
  /** Route-served files bypass the image optimizer. */
  unoptimized?: boolean;
};

/**
 * @param frames cards in slot order.
 * @param slots  grid layout; defaults to the six-card grid.
 */
export function FrameGrid({ frames, slots = gridSlots }: { frames: Frame[]; slots?: { span: string; sizes: string }[] }) {
  const rootRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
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
  }, []);

  return (
    <ul ref={rootRef} className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-x-6 md:gap-y-10">
      {frames.slice(0, slots.length).map((asset, i) => {
        const slot = slots[i];
        const n = String(i + 1).padStart(2, "0");
        const contain = asset.fit === "contain";
        return (
          <li key={asset.title} className={`min-w-0 ${slot.span}`}>
            <figure>
              <div
                data-frame
                className="group relative aspect-[4/5] max-h-[70svh] w-full overflow-clip rounded-card md:aspect-auto md:h-[clamp(18rem,32vw,32rem)]"
                style={{ clipPath: "inset(0% 0% 0% 0%)" }}
              >
                <div data-frame-inner className="absolute inset-0 will-change-transform">
                  {contain ? (
                    <div className="frame-texture absolute inset-0">
                      {/* corner registration marks */}
                      <span aria-hidden className="absolute top-4 left-4 h-4 w-4 border-t border-l border-champagne/50" />
                      <span aria-hidden className="absolute top-4 right-4 h-4 w-4 border-t border-r border-champagne/50" />
                      <span aria-hidden className="absolute bottom-4 left-4 h-4 w-4 border-b border-l border-champagne/50" />
                      <span aria-hidden className="absolute right-4 bottom-4 h-4 w-4 border-r border-b border-champagne/50" />
                      <span aria-hidden className="absolute top-8 left-8 font-display text-[clamp(3rem,5vw,4.5rem)] leading-none font-black text-outline">
                        {n}
                      </span>
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-[radial-gradient(45%_40%_at_50%_58%,rgb(118_30_50/0.45),transparent_75%)] transition-opacity duration-(--duration-base) group-hover:opacity-80"
                      />
                      <div className="absolute inset-x-[16%] top-[14%] bottom-[10%]">
                        <Image
                          src={asset.image.src}
                          alt={asset.image.alt}
                          fill
                          sizes={slot.sizes}
                          className="object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)] transition-[scale,translate] duration-(--duration-base) ease-(--ease-out-expo) group-hover:-translate-y-2 group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <Image
                        src={asset.image.src}
                        alt={asset.image.alt}
                        fill
                        unoptimized={asset.unoptimized}
                        placeholder={typeof asset.image.src === "object" && asset.image.src.blurDataURL ? "blur" : "empty"}
                        sizes={slot.sizes}
                        style={asset.position ? { objectPosition: asset.position } : undefined}
                        className={`object-cover transition-[scale,filter] duration-(--duration-base) ease-(--ease-out-expo) group-hover:scale-[1.04] ${
                          asset.graded ? "grade-img group-hover:saturate-[0.85]" : ""
                        }`}
                      />
                      {asset.graded && (
                        <div aria-hidden className="grade absolute inset-0 transition-opacity duration-(--duration-base) group-hover:opacity-60" />
                      )}
                      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-obsidian/50 via-transparent to-transparent" />
                    </>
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
              <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line pt-3">
                <span className="font-display-text text-label font-semibold text-ivory">
                  {n} — {asset.title}
                </span>
                {asset.note && <span className="text-label text-fg-subtle">{asset.note}</span>}
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
