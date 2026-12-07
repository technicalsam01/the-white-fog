"use client";

import { atmosphere } from "@/lib/atmosphere";
import { getGsap } from "@/lib/gsap";

type SceneValues = { density: number; tint: number; white?: number };

let current: gsap.core.Tween | null = null;

/** Smoothly move the shared atmosphere to a section's look. */
export function setScene(values: SceneValues, duration = 1.4) {
  const { gsap } = getGsap();
  current?.kill();
  current = gsap.to(atmosphere, {
    density: values.density,
    tint: values.tint,
    white: values.white ?? 0,
    duration,
    ease: "power2.inOut",
    onUpdate: () => {
      atmosphere.version++;
    },
  });
}

/** Called by scrubbed scenes that take direct control of the atmosphere. */
export function cancelScene() {
  current?.kill();
  current = null;
}

export const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
