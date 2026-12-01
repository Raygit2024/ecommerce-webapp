"use client";

import { type ReactNode, useCallback, useEffect, useRef, useState } from "react";

import { ArrowRightIcon } from "@/components/icons";

/**
 * Horizontal product carousel built on native scroll-snap: swipe on touch,
 * arrow buttons from tablet up. Children are the slides (server-rendered).
 */
export function ProductRail({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 1,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1,
    });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: 1 | -1) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });

  const arrow =
    "inline-flex size-11 items-center justify-center border border-ink transition-colors hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-25";

  return (
    <div>
      <div className="gutter mb-8 flex items-end justify-between gap-6 md:mb-12">
        <div>
          <p className="eyebrow text-muted">{eyebrow}</p>
          <h2 className="mt-3 text-3xl display md:text-5xl">{title}</h2>
        </div>
        <div className="hidden gap-2 md:flex">
          <button type="button" className={arrow} aria-label="Previous products" disabled={edges.start} onClick={() => scroll(-1)}>
            <ArrowRightIcon className="rotate-180" />
          </button>
          <button type="button" className={arrow} aria-label="Next products" disabled={edges.end} onClick={() => scroll(1)}>
            <ArrowRightIcon />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={update}
        className="no-scrollbar flex snap-x snap-mandatory gap-px overflow-x-auto overscroll-x-contain border-y border-line bg-line"
      >
        {children}
      </ul>
    </div>
  );
}

/** One slide: ~1.4 visible on phones, 2.2 on small tablets, 3 / 4 on larger screens. */
export function RailItem({ children }: { children: ReactNode }) {
  return (
    <li className="w-[72%] shrink-0 snap-start sm:w-[45%] md:w-[calc((100%-2px)/3)] xl:w-[calc((100%-3px)/4)]">
      {children}
    </li>
  );
}

/** `sizes` matching RailItem widths. */
export const RAIL_SIZES = "(min-width: 1280px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 45vw, 72vw";
