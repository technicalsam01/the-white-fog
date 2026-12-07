"use client";

import { useEffect, useState } from "react";
import type { Credit } from "@/config/imagery";
import { FrameGrid, type Frame } from "@/components/gallery/FrameGrid";

type Photo = { title: string; file: string; width: number; height: number; alt: string; credit: Credit };

const BASE_URL = "/legal-review/photography";

/**
 * LEGALLY GATED photographs, rendered into the gallery's single grid. Only
 * mounted when legalGates.productImagery is open (or in local legal preview).
 * The list and all its text come from the gated route, so none of it ships in
 * the public JS bundle.
 */
export function GatedProductStudies() {
  const [frames, setFrames] = useState<Frame[] | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(`${BASE_URL}/manifest.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((m: { photos: Photo[] }) => {
        if (!alive) return;
        setFrames(
          m.photos.map((p) => ({
            title: p.title,
            image: { src: `${BASE_URL}/${p.file}`, alt: p.alt },
            credit: p.credit,
            graded: true,
            unoptimized: true,
          })),
        );
      })
      .catch(() => alive && setFrames([]));
    return () => {
      alive = false;
    };
  }, []);

  return <FrameGrid frames={frames ?? []} pending={frames === null} />;
}
