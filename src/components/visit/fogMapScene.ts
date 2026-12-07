/**
 * The Visit map (MapLibre GL JS + OpenFreeMap). Loaded with a dynamic
 * import only when the section nears the viewport, so neither the library
 * nor its CSS is in the initial page bundle.
 */
import "maplibre-gl/dist/maplibre-gl.css";
import { AttributionControl, Map as MlMap, Marker, setWorkerUrl } from "maplibre-gl";
import { fogMapStyle } from "./fogMapStyle";

// v6 looks for its worker next to its own file, which the bundler moves.
// Point it at the worker shipped in the package; the bundler emits it as an asset.
setWorkerUrl(new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href);

export type FogMapOptions = {
  /** [lng, lat] */
  center: [number, number];
  label: string;
  sublabel: string;
  reduced: boolean;
  mobile: boolean;
  onReady: () => void;
  onFail: () => void;
  onMove: (lng: number, lat: number) => void;
};

export type FogMapController = {
  reveal: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  recentre: () => void;
  dispose: () => void;
};

/** The logo's doorway, drawn as the pin. Same geometry as LogoMark. */
const DOORWAY = `
<svg viewBox="0 0 48 64" aria-hidden="true" class="fogmap-pin-mark" fill="none">
  <path d="M6 62V26C6 14 17 9 24 2C31 9 42 14 42 26V62" stroke="var(--color-champagne)" stroke-width="3"/>
  <path d="M24 15.5L26.5 18.5L24 21.5L21.5 18.5Z" fill="var(--color-champagne)"/>
  <path d="M1 40H30" stroke="var(--color-ivory)" stroke-width="3"/>
  <path d="M15 47H47" stroke="var(--color-ivory)" stroke-opacity=".62" stroke-width="3"/>
</svg>`;

function pinElement(label: string, sublabel: string) {
  const el = document.createElement("div");
  el.className = "fogmap-pin";
  el.innerHTML = `
    <span class="fogmap-pin-ring" aria-hidden="true"></span>
    <span class="fogmap-pin-ring fogmap-pin-ring--late" aria-hidden="true"></span>
    <span class="fogmap-pin-core" aria-hidden="true"></span>
    ${DOORWAY}
    <span class="fogmap-pin-label">
      <span class="fogmap-pin-title"></span>
      <span class="fogmap-pin-sub"></span>
    </span>`;
  // textContent, not innerHTML, for the copy.
  el.querySelector(".fogmap-pin-title")!.textContent = label;
  el.querySelector(".fogmap-pin-sub")!.textContent = sublabel;
  return el;
}

export function createFogMap(container: HTMLElement, o: FogMapOptions): FogMapController {
  const final = {
    center: o.center,
    zoom: o.mobile ? 11.4 : 12.3,
    pitch: 52,
    bearing: -18,
  };

  // Throws if WebGL is unavailable; the caller catches and falls back.
  const map = new MlMap({
    container,
    style: fogMapStyle(o.label),
    center: o.center,
    zoom: o.reduced ? final.zoom : 4.4,
    pitch: o.reduced ? final.pitch : 0,
    bearing: o.reduced ? final.bearing : 0,
    minZoom: 3,
    maxZoom: 16.5,
    maxPitch: 62,
    attributionControl: false,
    // Page scroll is never hijacked: Ctrl/⌘ + scroll to zoom, two fingers on touch.
    cooperativeGestures: true,
    touchPitch: false,
    renderWorldCopies: false,
    pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
    locale: {
      "CooperativeGesturesHandler.WindowsHelpText": "Hold Ctrl and scroll to zoom",
      "CooperativeGesturesHandler.MacHelpText": "Hold ⌘ and scroll to zoom",
      "CooperativeGesturesHandler.MobileHelpText": "Use two fingers to move the map",
    },
  });
  map.addControl(new AttributionControl({ compact: true }), "bottom-right");

  const marker = new Marker({ element: pinElement(o.label, o.sublabel), anchor: "bottom" })
    .setLngLat(o.center)
    .addTo(map);

  let loaded = false;
  let styleLoaded = false;
  let revealed = false;
  let wantReveal = false;
  let failed = false;
  const fail = () => {
    if (failed || loaded) return;
    failed = true;
    o.onFail();
  };
  // The static graphic stays visible until the map's first full load. Only a
  // style that never loads gives up for good; a slow network or one bad tile
  // just delays the reveal instead of discarding the map.
  const timeout = window.setTimeout(() => !styleLoaded && fail(), 12000);
  map.once("style.load", () => {
    styleLoaded = true;
    window.clearTimeout(timeout);
  });
  map.on("error", () => {
    if (!styleLoaded) fail();
  });

  const emitMove = () => {
    const c = map.getCenter();
    o.onMove(c.lng, c.lat);
  };
  map.on("move", emitMove);

  const fly = () => {
    if (revealed) return;
    revealed = true;
    container.classList.add("is-revealed");
    if (o.reduced) return;
    map.flyTo({ ...final, duration: 4600, curve: 1.6, essential: false });
  };

  map.once("load", () => {
    loaded = true;
    window.clearTimeout(timeout);
    emitMove();
    o.onReady();
    if (wantReveal) fly();
  });

  return {
    reveal: () => {
      wantReveal = true;
      if (loaded) fly();
    },
    zoomIn: () => map.zoomIn({ duration: o.reduced ? 0 : 600 }),
    zoomOut: () => map.zoomOut({ duration: o.reduced ? 0 : 600 }),
    recentre: () =>
      o.reduced ? map.jumpTo(final) : map.flyTo({ ...final, duration: 1800, curve: 1.3, essential: false }),
    dispose: () => {
      window.clearTimeout(timeout);
      marker.remove();
      map.remove();
    },
  };
}
