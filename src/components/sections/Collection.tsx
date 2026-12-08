"use client";

import { business } from "@/config/business";
import { collection } from "@/config/imagery";
import { FrameGrid, type Frame } from "@/components/gallery/FrameGrid";
import { RevealText } from "@/components/animations/RevealText";

/**
 * The Collection: product categories, illustrated with cut-outs of the
 * signature render until the client's own product photographs are supplied.
 * A client photo (business.gallery, same order) replaces the render in its tile.
 * TODO(client): confirm the category list against what the store stocks.
 */
const frames: Frame[] = collection.map((c, i) => {
  const photo = business.gallery[i];
  return photo
    ? { title: c.title, note: c.note, image: { src: photo.src, alt: photo.alt }, graded: false }
    : { title: c.title, note: c.note, image: { src: c.image, alt: c.alt }, fit: "contain", graded: false };
});
const anyRender = business.gallery.length < collection.length;

export function Collection() {
  return (
    <div className="px-gutter py-section">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">04 — Collection</p>
          <RevealText as="h2" mode="chars" id="collection-title" className="mt-5 font-display text-display font-black">
            The collection
          </RevealText>
        </div>
        <div className="flex max-w-[38ch] flex-col items-start gap-4">
          <p className="text-body text-fg-muted">
            Hookahs and the parts that make them: glass, metal, hose and bowl. Visit the store or ask on WhatsApp for
            what is on the shelf today.
          </p>
          {anyRender && <p className="eyebrow text-fg-subtle">Illustrative renders</p>}
        </div>
      </div>

      <FrameGrid frames={frames} />
    </div>
  );
}
