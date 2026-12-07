"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";
import { getGsap } from "@/lib/gsap";
import { setScene } from "@/lib/scene";

type Props = ComponentPropsWithoutRef<"section"> & {
  density: number;
  tint: number;
};

/**
 * A section that, while it occupies the centre of the viewport, steers the
 * shared atmosphere (fog density + burgundy warmth). Children may be server
 * components.
 */
export function Scene({ density, tint, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const { ScrollTrigger } = getGsap();
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 55%",
      end: "bottom 45%",
      onToggle: (self) => {
        if (self.isActive) setScene({ density, tint });
      },
    });
    return () => st.kill();
  }, [density, tint]);
  return (
    <section ref={ref} {...rest}>
      {children}
    </section>
  );
}
