import { gallery } from "@/config/imagery";
import { FrameGrid, quadSlots, type Frame } from "@/components/gallery/FrameGrid";
import { RevealText } from "@/components/animations/RevealText";

/** Hookah photography: representative stock photos until the client's own are supplied. */
const frames: Frame[] = gallery.map((g) => ({
  title: g.title,
  image: { src: g.image, alt: g.alt },
  credit: g.credit,
  graded: true,
}));

export function Gallery() {
  return (
    <div className="px-gutter py-section">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">05 — Gallery</p>
          <RevealText as="h2" mode="chars" id="gallery-title" className="mt-5 font-display text-display font-black">
            Coal & glass
          </RevealText>
        </div>
        <div className="flex max-w-[38ch] flex-col items-start gap-4">
          <p className="text-body text-fg-muted">
            Charcoal, tongs, heat management and a well-set bowl: the essentials that make a hookah work.
          </p>
          <p className="eyebrow text-fg-subtle">Representative photos</p>
        </div>
      </div>

      <FrameGrid frames={frames} slots={quadSlots} />
    </div>
  );
}
