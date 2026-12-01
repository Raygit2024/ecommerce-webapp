"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import type { Photo } from "@/lib/images";

export type GallerySlide = Photo & {
  /** Render as a zoomed detail crop around this CSS position, e.g. "50% 40%". */
  zoomFocus?: string;
};

/**
 * Product imagery. Phones: full-width swipeable carousel (scroll-snap) with a
 * position counter. Tablet and up: images stacked vertically at full column
 * width so the page scrolls through them beside the sticky info panel.
 */
export function ProductGallery({ slides }: { slides: GallerySlide[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el || el.clientWidth === 0) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="relative">
      <ul
        ref={track}
        onScroll={onScroll}
        aria-label="Product images"
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto md:flex-col md:gap-px md:overflow-visible md:bg-line"
      >
        {slides.map((s, i) => (
          <li key={i} className="relative aspect-4/5 w-full shrink-0 snap-start overflow-hidden bg-surface">
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(min-width: 1280px) 60vw, (min-width: 768px) 55vw, 100vw"
              // Slides reusing the first photo (the zoomed detail crop) resolve to the
              // same URL, so loading them eagerly costs nothing extra — and keeps
              // Next from flagging a lazy copy of the LCP image.
              loading={i === 0 || s.src === slides[0].src ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              className={`object-cover ${s.zoomFocus ? "scale-[2.2]" : ""}`}
              style={s.zoomFocus ? { objectPosition: s.zoomFocus, transformOrigin: s.zoomFocus } : undefined}
            />
          </li>
        ))}
      </ul>

      {slides.length > 1 && (
        <p
          aria-live="polite"
          className="absolute right-4 bottom-4 bg-paper/90 px-2.5 py-1 eyebrow md:hidden"
        >
          {index + 1} / {slides.length}
        </p>
      )}
    </div>
  );
}
