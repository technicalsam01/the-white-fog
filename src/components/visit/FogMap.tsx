"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Minus, Plus, LocateFixed } from "lucide-react";
import { media } from "@/config/motion";
import type { FogMapController } from "./fogMapScene";

type Props = {
  lat: number;
  lng: number;
  label: string;
  sublabel: string;
  /** Shown until the map is ready, and kept if it can't load (no WebGL, offline). */
  fallback: ReactNode;
};

const fmt = (v: number, pos: string, neg: string) => `${Math.abs(v).toFixed(4)}° ${v >= 0 ? pos : neg}`;

/**
 * Interactive map for the Visit section. The library is fetched only when the
 * section nears the viewport; the camera glides in once it's in view.
 */
export function FogMap({ lat, lng, label, sublabel, fallback }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const coordRef = useRef<HTMLSpanElement>(null);
  const ctrl = useRef<FogMapController | null>(null);
  const [state, setState] = useState<"idle" | "ready" | "fallback">("idle");

  useEffect(() => {
    const root = rootRef.current!;
    const el = mapRef.current!;
    let disposed = false;
    const reduced = window.matchMedia(media.reduce).matches;
    const mobile = window.innerWidth < 1024;

    const hasWebGL = (() => {
      try {
        const c = document.createElement("canvas");
        return !!(c.getContext("webgl2") || c.getContext("webgl"));
      } catch {
        return false;
      }
    })();

    // Fly in once at least a third of the map is on screen.
    const viewIO = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        viewIO.disconnect();
        ctrl.current?.reveal();
        root.dataset.inview = "1";
      },
      { threshold: 0.35 },
    );

    // Fetch the library within ~1 viewport.
    const loadIO = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        loadIO.disconnect();
        if (!hasWebGL) return setState("fallback");
        import("./fogMapScene")
          .then(({ createFogMap }) => {
            if (disposed) return;
            try {
              ctrl.current = createFogMap(el, {
                center: [lng, lat],
                label,
                sublabel,
                reduced,
                mobile,
                onReady: () => !disposed && setState("ready"),
                onFail: () => !disposed && setState("fallback"),
                onMove: (x, y) => {
                  if (coordRef.current) coordRef.current.textContent = `${fmt(y, "N", "S")} · ${fmt(x, "E", "W")}`;
                },
              });
              if (root.dataset.inview) ctrl.current.reveal();
            } catch {
              setState("fallback");
            }
          })
          .catch(() => !disposed && setState("fallback"));
      },
      { rootMargin: "100% 0px" },
    );

    loadIO.observe(root);
    viewIO.observe(root);
    return () => {
      disposed = true;
      loadIO.disconnect();
      viewIO.disconnect();
      ctrl.current?.dispose();
      ctrl.current = null;
    };
  }, [lat, lng, label, sublabel]);

  const ready = state === "ready";
  const btn =
    "grid size-11 place-items-center text-fg-muted transition-colors hover:text-ivory focus-visible:text-ivory disabled:opacity-40";

  return (
    <div ref={rootRef} className="relative h-full w-full">
      {/* static graphic: placeholder while loading, fallback if the map can't run */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "pointer-events-none opacity-0" : "opacity-100"}`}
        aria-hidden={ready || undefined}
      >
        {fallback}
      </div>

      {state !== "fallback" && (
        <div
          className={`fogmap absolute inset-0 overflow-clip rounded-panel border border-line transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <div
            ref={mapRef}
            // MapLibre forces position: relative on this node, so size it explicitly.
            className="h-full w-full"
            role="region"
            aria-label={`Interactive map centred on ${label}. ${sublabel}.`}
          />

          {/* fog edges + film of light over the map */}
          <div aria-hidden className="fogmap-vignette pointer-events-none absolute inset-0" />

          {/* HUD */}
          <div className="pointer-events-none absolute inset-x-5 top-5 flex items-start justify-between gap-4">
            {/* very narrow maps keep the live coordinates and drop the label */}
            <p className="eyebrow whitespace-nowrap max-[379px]:hidden">Live map</p>
            <span ref={coordRef} className="eyebrow ml-auto text-right whitespace-nowrap text-fg-subtle tabular-nums" aria-hidden>
              {fmt(lat, "N", "S")} · {fmt(lng, "E", "W")}
            </span>
          </div>
          <div className="glass absolute top-1/2 left-4 flex -translate-y-1/2 flex-col overflow-clip rounded-pill sm:right-5 sm:left-auto">
            <button type="button" className={btn} onClick={() => ctrl.current?.zoomIn()} disabled={!ready}>
              <Plus size={16} aria-hidden />
              <span className="sr-only">Zoom in</span>
            </button>
            <span className="mx-3 h-px bg-line" aria-hidden />
            <button type="button" className={btn} onClick={() => ctrl.current?.zoomOut()} disabled={!ready}>
              <Minus size={16} aria-hidden />
              <span className="sr-only">Zoom out</span>
            </button>
            <span className="mx-3 h-px bg-line" aria-hidden />
            <button type="button" className={btn} onClick={() => ctrl.current?.recentre()} disabled={!ready}>
              <LocateFixed size={16} aria-hidden />
              <span className="sr-only">Recentre on {label}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
