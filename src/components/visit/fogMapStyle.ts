import type { ExpressionSpecification, StyleSpecification } from "maplibre-gl";
import { palette as c } from "@/config/brand";

/**
 * "Fog" map style: a custom MapLibre style over OpenFreeMap's free vector
 * tiles (OpenMapTiles schema, OpenStreetMap data). No API key, no account.
 *
 * Night-time and almost monochrome: obsidian land, wine water, roads as
 * champagne hairlines that brighten with importance, and sparse labels.
 * Only types are imported from maplibre-gl here, so this file adds nothing
 * to the page bundle until the map itself is lazy-loaded.
 */

const ivory = (a: number) => `rgba(241, 234, 228, ${a})`;
const champagne = (a: number) => `rgba(196, 165, 140, ${a})`;
const name: ExpressionSpecification = ["coalesce", ["get", "name:en"], ["get", "name:latin"], ["get", "name"]];

export function fogMapStyle(hideLabel: string): StyleSpecification {
  return {
    version: 8,
    glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
    sources: {
      osm: {
        type: "vector",
        url: "https://tiles.openfreemap.org/planet",
        attribution:
          '<a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer">OpenFreeMap</a> · <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener noreferrer">© OpenMapTiles</a> · Data <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors</a>',
      },
    },
    // Soft fades whenever a paint value changes (used for the reveal).
    transition: { duration: 1400, delay: 0 },
    layers: [
      { id: "bg", type: "background", paint: { "background-color": c.midnight } },
      {
        id: "landcover",
        type: "fill",
        source: "osm",
        "source-layer": "landcover",
        paint: { "fill-color": "#120f11", "fill-opacity": 0.9 },
      },
      {
        id: "landuse",
        type: "fill",
        source: "osm",
        "source-layer": "landuse",
        filter: ["in", ["get", "class"], ["literal", ["residential", "commercial", "retail", "industrial"]]],
        paint: { "fill-color": "#110d0f" },
      },
      {
        id: "water",
        type: "fill",
        source: "osm",
        "source-layer": "water",
        paint: { "fill-color": c.wine, "fill-opacity": 0.85 },
      },
      {
        id: "waterway",
        type: "line",
        source: "osm",
        "source-layer": "waterway",
        paint: { "line-color": c.wine, "line-width": ["interpolate", ["linear"], ["zoom"], 8, 0.5, 14, 1.6] },
      },
      {
        id: "building",
        type: "fill",
        source: "osm",
        "source-layer": "building",
        minzoom: 13,
        paint: {
          "fill-color": c.charcoal,
          "fill-outline-color": ivory(0.06),
          "fill-opacity": ["interpolate", ["linear"], ["zoom"], 13, 0, 15, 0.9],
        },
      },
      {
        id: "boundary",
        type: "line",
        source: "osm",
        "source-layer": "boundary",
        filter: ["<=", ["get", "admin_level"], 4],
        paint: { "line-color": champagne(0.22), "line-width": 0.8, "line-dasharray": [3, 3] },
      },
      {
        id: "rail",
        type: "line",
        source: "osm",
        "source-layer": "transportation",
        minzoom: 10,
        filter: ["==", ["get", "class"], "rail"],
        paint: { "line-color": ivory(0.1), "line-width": 0.8, "line-dasharray": [2, 3] },
      },
      {
        id: "road-minor",
        type: "line",
        source: "osm",
        "source-layer": "transportation",
        minzoom: 11,
        filter: ["in", ["get", "class"], ["literal", ["minor", "service", "tertiary"]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": ivory(0.09),
          "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 11, 0.3, 16, 2.4],
        },
      },
      {
        id: "road-mid",
        type: "line",
        source: "osm",
        "source-layer": "transportation",
        minzoom: 7,
        filter: ["in", ["get", "class"], ["literal", ["primary", "secondary"]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": champagne(0.3),
          "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 7, 0.3, 16, 3.2],
        },
      },
      {
        id: "road-major",
        type: "line",
        source: "osm",
        "source-layer": "transportation",
        filter: ["in", ["get", "class"], ["literal", ["motorway", "trunk"]]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": champagne(0.58),
          "line-width": ["interpolate", ["exponential", 1.6], ["zoom"], 5, 0.4, 16, 4],
        },
      },
      {
        id: "place",
        type: "symbol",
        source: "osm",
        "source-layer": "place",
        filter: [
          "all",
          ["in", ["get", "class"], ["literal", ["city", "town", "suburb", "neighbourhood", "quarter"]]],
          // The pinned city gets its own label in the site's typefaces.
          ["!=", name, hideLabel],
        ],
        layout: {
          "text-field": ["upcase", name],
          "text-font": ["Noto Sans Regular"],
          "text-size": ["match", ["get", "class"], ["city", "town"], 11, 9.5],
          "text-letter-spacing": 0.24,
          "text-max-width": 8,
        },
        paint: {
          "text-color": ivory(0.4),
          "text-halo-color": c.midnight,
          "text-halo-width": 1.4,
        },
      },
    ],
  };
}
