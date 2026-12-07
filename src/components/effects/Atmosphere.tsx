"use client";

import { useEffect, useRef } from "react";
import { atmosphere } from "@/lib/atmosphere";
import { fogFragment, fogVertex } from "./fogShader";

/**
 * Fixed atmospheric stack:
 *  - base lighting (CSS gradients) + burgundy tint layer (opacity driven)
 *  - pointer light (desktop only)
 *  - WebGL fog OVER content (pointer-events: none), low-res for performance
 *  - film grain
 * Falls back to CSS-only lighting when WebGL is unavailable.
 */
export function Atmosphere() {
  const hostRef = useRef<HTMLDivElement>(null);
  const tintRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const tintEl = tintRef.current;
    const lightEl = lightRef.current;
    if (!host || !tintEl || !lightEl) return;
    // Created per mount so a disposed (lost) context is never reused.
    const canvas = document.createElement("canvas");
    canvas.className = "h-full w-full";
    host.appendChild(canvas);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const small = window.innerWidth < 768;

    // ---------- pointer ----------
    const target = { x: 0.5, y: 0.5 };
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth;
      target.y = 1 - e.clientY / window.innerHeight;
      atmosphere.pointerActive = 1;
    };
    const onLeave = () => (atmosphere.pointerActive = 0);
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    // ---------- WebGL ----------
    const gl = canvas.getContext("webgl", {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "low-power",
    });

    let raf = 0;
    let running = true;
    let lastTint = -1;
    let frame = 0;
    const start = performance.now();
    const scale = small ? 0.33 : 0.5;

    let draw: ((time: number) => void) | null = null;
    let resize: (() => void) | null = null;

    if (gl) {
      const compile = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, fogVertex));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fogFragment(small ? 4 : 5)));
      gl.linkProgram(prog);
      if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "aPos");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const u = (n: string) => gl.getUniformLocation(prog, n);
        const uRes = u("uRes"),
          uTime = u("uTime"),
          uPointer = u("uPointer"),
          uPA = u("uPointerActive"),
          uDensity = u("uDensity"),
          uTint = u("uTint"),
          uWhite = u("uWhite");

        resize = () => {
          const w = Math.max(1, Math.round(window.innerWidth * scale));
          const h = Math.max(1, Math.round(window.innerHeight * scale));
          canvas.width = w;
          canvas.height = h;
          gl.viewport(0, 0, w, h);
          gl.uniform2f(uRes, w, h);
        };
        resize();

        let smoothPA = 0;
        draw = (time: number) => {
          smoothPA += (atmosphere.pointerActive - smoothPA) * 0.05;
          gl.uniform1f(uTime, reduce ? 12 : time);
          gl.uniform2f(uPointer, atmosphere.pointerX, atmosphere.pointerY);
          gl.uniform1f(uPA, smoothPA);
          gl.uniform1f(uDensity, atmosphere.density);
          gl.uniform1f(uTint, atmosphere.tint);
          gl.uniform1f(uWhite, atmosphere.white);
          gl.clearColor(0, 0, 0, 0);
          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
        canvas.dataset.ready = "true";
      }
    }

    const onResize = () => resize?.();
    window.addEventListener("resize", onResize);

    let lastVersion = -1;
    let lastWhite = -1;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!running) return;
      frame++;

      // pointer smoothing + CSS light
      atmosphere.pointerX += (target.x - atmosphere.pointerX) * 0.08;
      atmosphere.pointerY += (target.y - atmosphere.pointerY) * 0.08;
      if (fine) {
        lightEl.style.transform = `translate3d(${atmosphere.pointerX * 100}vw, ${(1 - atmosphere.pointerY) * 100}vh, 0)`;
      }
      if (Math.abs(atmosphere.tint - lastTint) > 0.002) {
        lastTint = atmosphere.tint;
        tintEl.style.opacity = String(lastTint);
      }

      if (!draw) return;
      // Reduced motion: render only on state changes. Small screens: 30fps.
      if (reduce) {
        if (lastVersion === atmosphere.version && lastWhite === atmosphere.white) return;
        lastVersion = atmosphere.version;
        lastWhite = atmosphere.white;
      } else if (small && frame % 2) {
        return;
      }
      draw((performance.now() - start) / 1000);
    };
    raf = requestAnimationFrame(tick);

    const onVis = () => (running = !document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }, []);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-(--z-atmos) overflow-hidden">
        {/* Base lighting: obsidian with a low maroon horizon */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 70% at 50% 115%, rgb(82 18 31 / 0.55), transparent 60%), radial-gradient(60% 50% at 85% -10%, rgb(53 16 25 / 0.6), transparent 70%), #080708",
          }}
        />
        {/* Warm burgundy scene light (opacity = atmosphere.tint) */}
        <div
          ref={tintRef}
          className="absolute inset-0"
          style={{
            opacity: 0.15,
            background:
              "radial-gradient(90% 80% at 30% 60%, rgb(118 30 50 / 0.55), transparent 65%), radial-gradient(70% 60% at 90% 100%, rgb(82 18 31 / 0.8), transparent 70%)",
          }}
        />
        {/* Pointer light (desktop) */}
        <div
          ref={lightRef}
          className="absolute -top-[30vmax] -left-[30vmax] h-[60vmax] w-[60vmax] rounded-full opacity-60 will-change-transform"
          style={{
            background: "radial-gradient(closest-side, rgb(118 30 50 / 0.35), transparent)",
            transform: "translate3d(50vw, 50vh, 0)",
          }}
        />
      </div>
      <div ref={hostRef} aria-hidden data-fog className="pointer-events-none fixed inset-0 z-(--z-fog)" />
      <div aria-hidden className="pointer-events-none fixed inset-0 z-(--z-fog) overflow-hidden">
        <div className="grain" />
      </div>
    </>
  );
}
