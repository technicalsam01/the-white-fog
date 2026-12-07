"use client";

import { business } from "@/config/business";
import { canRender, isGateOpen, legalGates, legalPreview } from "@/config/legal";
import { FrameGrid, gallerySlots, type Frame } from "@/components/gallery/FrameGrid";
import { GatedProductStudies } from "@/components/gallery/GatedProductStudies";
import { RevealText } from "@/components/animations/RevealText";

/**
 * One grid, three sources, in order of precedence:
 * 1. Client photography (business.gallery) always wins.
 * 2. Licensed reference photographs, legal-gated (legalGates.productImagery):
 *    fetched at runtime from the gated route, so none of their text is bundled.
 * 3. Otherwise, labelled placeholders that double as the photographer's shot list.
 */
const clientFrames: Frame[] = business.gallery.map((a, i) => ({
  title: gallerySlots[i]?.subject ?? `Frame ${i + 1}`,
  image: { src: a.src, alt: a.alt },
  graded: false,
}));
const usingClient = clientFrames.length > 0;

const showReference = !usingClient && canRender(legalGates.productImagery);
const previewOnly = showReference && legalPreview && !isGateOpen(legalGates.productImagery);

export function Gallery() {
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
          {previewOnly && (
            <p className="rounded-pill border border-champagne/60 px-3 py-1 text-label font-semibold text-champagne">
              Legal preview — not for publication
            </p>
          )}
          <p className="text-body text-fg-muted">
            {usingClient
              ? "Moments from the store."
              : showReference
                ? "These are licensed reference photographs, not our store — they make way for our own photography."
                : "Our own photography is on its way. Each frame holds a place for it."}
          </p>
        </div>
      </div>

      {usingClient ? <FrameGrid frames={clientFrames} /> : showReference ? <GatedProductStudies /> : <FrameGrid frames={[]} />}
    </div>
  );
}
