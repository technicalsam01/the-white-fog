"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { getGsap } from "@/lib/gsap";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "cta" | "ghost";
  strength?: number;
};

const variants = {
  cta: "bg-cta text-ivory shadow-cta hover:bg-cta-hover",
  ghost: "border border-line-strong text-ivory hover:border-champagne hover:text-champagne",
};

/**
 * Pill button with a magnetic pull on fine pointers. On touch it is a normal
 * button. Inner label moves further than the shell for parallax depth.
 */
export const MagneticButton = forwardRef<HTMLButtonElement, Props>(function MagneticButton(
  { children, variant = "cta", strength = 0.35, className = "", ...rest },
  ref,
) {
  const btn = useRef<HTMLButtonElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  useImperativeHandle(ref, () => btn.current!);

  useEffect(() => {
    const el = btn.current;
    const inner = label.current;
    if (!el || !inner) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    const { gsap } = getGsap();
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const ixTo = gsap.quickTo(inner, "x", { duration: 0.6, ease: "power3.out" });
    const iyTo = gsap.quickTo(inner, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * strength);
      yTo(dy * strength);
      ixTo(dx * strength * 0.4);
      iyTo(dy * strength * 0.4);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
      ixTo(0);
      iyTo(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [strength]);

  return (
    <button
      ref={btn}
      className={`relative inline-flex min-h-11 items-center justify-center gap-2 rounded-pill px-6 whitespace-nowrap font-display-text text-label font-semibold transition-[background-color,border-color,color,opacity,scale] duration-(--duration-micro) active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45 ${variants[variant]} ${className}`}
      {...rest}
    >
      <span ref={label} className="inline-flex items-center gap-2">
        {children}
      </span>
    </button>
  );
});
