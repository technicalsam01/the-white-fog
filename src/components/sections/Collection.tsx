"use client";

import { business } from "@/config/business";
import { collection } from "@/config/imagery";
import { FrameGrid, type Frame } from "@/components/gallery/FrameGrid";
import { RevealText } from "@/components/animations/RevealText";

/**
 * The Collection: one card per product category, each with a representative
 * product photograph until the client's own are supplied. A client photo
 * (business.gallery, same order) replaces the stock photo in its card.
 * TODO(client): confirm the category list against what the store stocks.
 */
const frames: Frame[] = collection.map((c, i) => {
  const photo = business.gallery[i];
  return photo
    ? { title: c.title, note: c.note, image: { src: photo.src, alt: photo.alt }, graded: false }
    : { title: c.title, note: c.note, image: { src: c.image, alt: c.alt }, credit: c.credit, position: c.position, graded: true };
});
const anyStock = business.gallery.length < collection.length;

export function Collection() {
  return (
    <div className="px-gutter py-section">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">04 — Collection</p>
          <RevealText as="h2" mode="chars" id="collection-title" className="mt-5 font-display text-display font-black">
            The collection
          </RevealText>
        </div>
        <div className="flex max-w-[38ch] flex-col items-start gap-4">
          <p className="text-body text-fg-muted">
            Complete hookahs and the accessories that go with them. Stock changes, so message us on WhatsApp to check
            what is available before you visit.
          </p>
          {anyStock && <p className="eyebrow text-fg-subtle">Representative photos</p>}
        </div>
      </div>

      <FrameGrid frames={frames} />
    </div>
  );
}
