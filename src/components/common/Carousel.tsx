"use client";

import type { ReactNode } from "react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { useCarousel } from "@/hooks/useCarousel";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  /** Tailwind classes for each slide's width, e.g. "basis-[80%] md:basis-1/3" */
  className?: string;
  trackClassName?: string;
  arrowOffset?: string;
};

/**
 * Horizontal scroll-snap carousel with prev/next arrows.
 * Children should be <CarouselSlide> elements (or any snap-start items).
 */
export function Carousel({ children, className, trackClassName, arrowOffset = "left-3 right-3" }: Props) {
  const { trackRef, canPrev, canNext, prev, next } = useCarousel();
  return (
    <div className={cn("relative", className)}>
      <div
        ref={trackRef}
        className={cn("no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto", trackClassName)}
      >
        {children}
      </div>
      <div className={cn("pointer-events-none absolute top-1/2 flex -translate-y-1/2 justify-between", arrowOffset)}>
        <ArrowButton direction="prev" onClick={prev} disabled={!canPrev} className="pointer-events-auto" />
        <ArrowButton direction="next" onClick={next} disabled={!canNext} className="pointer-events-auto" />
      </div>
    </div>
  );
}

export function CarouselSlide({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("shrink-0 snap-start", className)}>{children}</div>;
}
