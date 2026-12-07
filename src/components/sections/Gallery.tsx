"use client";

import { lazy, Suspense } from "react";
import { business } from "@/config/business";
import { imagery } from "@/config/imagery";
import { FrameGrid, gallerySlots, type Frame } from "@/components/gallery/FrameGrid";
import { RevealText } from "@/components/animations/RevealText";

// Gated code loads only when the page asks for it.
const GatedProductStudies = lazy(() =>
  import("@/components/gallery/GatedProductStudies").then((m) => ({ default: m.GatedProductStudies })),
);

/** Passed by the page: non-null only when the product-imagery gate is open (or local legal preview). */
export type GalleryReference = { preview: boolean } | null;

/**
 * One grid, three sources, in order of precedence:
 * 1. Client photography (business.gallery) always wins.
 * 2. Product photographs, legal-gated: fetched at runtime from the gated route,
 *    so none of their text is bundled.
 * 3. Otherwise, licensed mood photography (non-product subjects).
 */
const clientFrames: Frame[] = business.gallery.map((a, i) => ({
  title: gallerySlots[i]?.subject ?? `Frame ${i + 1}`,
  image: { src: a.src, alt: a.alt },
  graded: false,
}));
const usingClient = clientFrames.length > 0;

const moodFrames: Frame[] = imagery.gallery.map((m) => ({
  title: m.title,
  image: { src: m.image.src, alt: m.alt },
  credit: m.credit,
  graded: true,
}));

export function Gallery({ reference }: { reference: GalleryReference }) {
  const showReference = !usingClient && reference !== null;

  return (
    <div className="px-gutter py-section">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">04 — Gallery</p>
          <RevealText as="h2" mode="chars" id="gallery-title" className="mt-5 font-display text-display font-black">
            In frame
          </RevealText>
        </div>
        <div className="flex max-w-[38ch] flex-col items-start gap-4">
          {showReference && reference.preview && (
            <p className="rounded-pill border border-champagne/60 px-3 py-1 text-label font-semibold text-champagne">
              Legal preview — not for publication
            </p>
          )}
          <p className="text-body text-fg-muted">
            {usingClient
              ? "Moments from the store."
              : "Velvet, brass, warm light and a little fog: the mood we keep, from the Pink City after dark."}
          </p>
          {!usingClient && (
            <p className="eyebrow text-fg-subtle">
              {showReference ? "Licensed reference photographs · not our store" : "Mood references · not our store"}
            </p>
          )}
        </div>
      </div>

      {usingClient ? (
        <FrameGrid frames={clientFrames} />
      ) : showReference ? (
        <Suspense fallback={<FrameGrid frames={[]} pending />}>
          <GatedProductStudies />
        </Suspense>
      ) : (
        <FrameGrid frames={moodFrames} />
      )}
    </div>
  );
}
