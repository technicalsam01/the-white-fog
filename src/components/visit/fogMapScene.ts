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

/** The logo's mark (rainbow arch over the hookah bowl), drawn as the pin. Same geometry as the Logo component, heavier arch for the small size. */
const DOORWAY = `
<svg viewBox="1.8 11.8 96.4 48.2" aria-hidden="true" class="fogmap-pin-mark" fill="none">
  <defs><linearGradient id="fogmap-pin-rb-0" gradientUnits="userSpaceOnUse" x1="4" y1="60" x2="5.57" y2="48.09"><stop offset="0" stop-color="#E04A3F"/><stop offset="1" stop-color="#E1503F"/></linearGradient><linearGradient id="fogmap-pin-rb-1" gradientUnits="userSpaceOnUse" x1="5.57" y1="48.09" x2="10.16" y2="37"><stop offset="0" stop-color="#E1503F"/><stop offset="1" stop-color="#EB773A"/></linearGradient><linearGradient id="fogmap-pin-rb-2" gradientUnits="userSpaceOnUse" x1="10.16" y1="37" x2="17.47" y2="27.47"><stop offset="0" stop-color="#EB773A"/><stop offset="1" stop-color="#F19B3A"/></linearGradient><linearGradient id="fogmap-pin-rb-3" gradientUnits="userSpaceOnUse" x1="17.47" y1="27.47" x2="27" y2="20.16"><stop offset="0" stop-color="#F19B3A"/><stop offset="1" stop-color="#F3C146"/></linearGradient><linearGradient id="fogmap-pin-rb-4" gradientUnits="userSpaceOnUse" x1="27" y1="20.16" x2="38.09" y2="15.57"><stop offset="0" stop-color="#F3C146"/><stop offset="1" stop-color="#B7C25C"/></linearGradient><linearGradient id="fogmap-pin-rb-5" gradientUnits="userSpaceOnUse" x1="38.09" y1="15.57" x2="50" y2="14"><stop offset="0" stop-color="#B7C25C"/><stop offset="1" stop-color="#4DB26B"/></linearGradient><linearGradient id="fogmap-pin-rb-6" gradientUnits="userSpaceOnUse" x1="50" y1="14" x2="61.91" y2="15.57"><stop offset="0" stop-color="#4DB26B"/><stop offset="1" stop-color="#38A7AD"/></linearGradient><linearGradient id="fogmap-pin-rb-7" gradientUnits="userSpaceOnUse" x1="61.91" y1="15.57" x2="73" y2="20.16"><stop offset="0" stop-color="#38A7AD"/><stop offset="1" stop-color="#3891D5"/></linearGradient><linearGradient id="fogmap-pin-rb-8" gradientUnits="userSpaceOnUse" x1="73" y1="20.16" x2="82.53" y2="27.47"><stop offset="0" stop-color="#3891D5"/><stop offset="1" stop-color="#4B6CD2"/></linearGradient><linearGradient id="fogmap-pin-rb-9" gradientUnits="userSpaceOnUse" x1="82.53" y1="27.47" x2="89.84" y2="37"><stop offset="0" stop-color="#4B6CD2"/><stop offset="1" stop-color="#6B5CD0"/></linearGradient><linearGradient id="fogmap-pin-rb-10" gradientUnits="userSpaceOnUse" x1="89.84" y1="37" x2="94.43" y2="48.09"><stop offset="0" stop-color="#6B5CD0"/><stop offset="1" stop-color="#955BD0"/></linearGradient><linearGradient id="fogmap-pin-rb-11" gradientUnits="userSpaceOnUse" x1="94.43" y1="48.09" x2="96" y2="60"><stop offset="0" stop-color="#955BD0"/><stop offset="1" stop-color="#9B5BD0"/></linearGradient></defs>
  <g stroke-width="6.5"><path d="M4 60A46 46 0 0 1 5.62 47.9" stroke="url(#fogmap-pin-rb-0)"/><path d="M5.57 48.09A46 46 0 0 1 10.26 36.83" stroke="url(#fogmap-pin-rb-1)"/><path d="M10.16 37A46 46 0 0 1 17.62 27.33" stroke="url(#fogmap-pin-rb-2)"/><path d="M17.47 27.47A46 46 0 0 1 27.17 20.06" stroke="url(#fogmap-pin-rb-3)"/><path d="M27 20.16A46 46 0 0 1 38.29 15.52" stroke="url(#fogmap-pin-rb-4)"/><path d="M38.09 15.57A46 46 0 0 1 50.2 14" stroke="url(#fogmap-pin-rb-5)"/><path d="M50 14A46 46 0 0 1 62.1 15.62" stroke="url(#fogmap-pin-rb-6)"/><path d="M61.91 15.57A46 46 0 0 1 73.17 20.26" stroke="url(#fogmap-pin-rb-7)"/><path d="M73 20.16A46 46 0 0 1 82.67 27.62" stroke="url(#fogmap-pin-rb-8)"/><path d="M82.53 27.47A46 46 0 0 1 89.94 37.17" stroke="url(#fogmap-pin-rb-9)"/><path d="M89.84 37A46 46 0 0 1 94.48 48.29" stroke="url(#fogmap-pin-rb-10)"/><path d="M94.43 48.09A46 46 0 0 1 96 60" stroke="url(#fogmap-pin-rb-11)"/></g>
  <path d="M40.5 34L59.5 34C59.5 37.8 56.4 40.6 53.4 42.4L53.4 43.6C53.8 45.6 56.4 46.3 59 46.3L62.6 46.3C61.9 48.4 59 49.4 54.6 49.4C53.6 52 53.4 55 54.6 57.6C55 58.8 54.4 60 53.2 60L46.8 60C45.6 60 45 58.8 45.4 57.6C46.6 55 46.4 52 45.4 49.4C41 49.4 38.1 48.4 37.4 46.3L41 46.3C43.6 46.3 46.2 45.6 46.6 43.6L46.6 42.4C43.6 40.6 40.5 37.8 40.5 34Z" fill="var(--color-ivory)"/>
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
    zoom: o.mobile ? 13.4 : 14.2,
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
