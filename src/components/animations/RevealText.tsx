"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { getGsap } from "@/lib/gsap";
import { ease, stagger } from "@/config/motion";

type Tag = "h2" | "h3" | "p" | "span" | "div";

/**
 * Line-masked reveal: each line rises from behind its own mask as the text
 * enters the viewport. `mode="chars"` reveals letter by letter inside lines.
 * Uses GSAP SplitText (aria handled by SplitText, reverted on unmount).
 */
export function RevealText({
  as = "div",
  children,
  className,
  mode = "lines",
  delay = 0,
  id,
}: {
  as?: Tag;
  children: ReactNode;
  className?: string;
  mode?: "lines" | "chars";
  delay?: number;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { gsap, SplitText } = getGsap();
    const split = SplitText.create(el, {
      type: mode === "chars" ? "lines,chars" : "lines",
      mask: "lines",
      autoSplit: true,
      onSplit(self) {
        const targets = mode === "chars" ? self.chars : self.lines;
        return gsap.from(targets, {
          yPercent: 115,
          rotate: mode === "chars" ? 4 : 0,
          duration: 1.3,
          ease: ease.out,
          delay,
          stagger: mode === "chars" ? stagger.chars : stagger.lines,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      },
    });
    return () => split.revert();
  }, [mode, delay]);

  const Tag = as as "div";
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={className} id={id}>
      {children}
    </Tag>
  );
}
