"use client";

import { Children, cloneElement, isValidElement, type CSSProperties, type ReactElement, type ReactNode } from "react";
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

type SlideProps = { children: ReactNode; className?: string; style?: CSSProperties; copy?: boolean };

/**
 * Endless horizontal scroll-snap carousel with prev/next arrows. Children must be
 * <CarouselSlide> elements. A copy of the slides sits on each side, so it can be
 * moved in either direction for ever, even when all the slides fit on screen.
 */
export function Carousel({ children, className, trackClassName, arrowOffset = "left-3 right-3" }: Props) {
  const slides = Children.toArray(children).filter(isValidElement) as ReactElement<SlideProps>[];
  const loop = slides.length > 1;
  const { trackRef, prev, next } = useCarousel(slides.length);
  // The real slides stay first in the page so the CMS editor can still address them;
  // CSS order puts one copy before and one after.
  const copies = (name: string, order: number) =>
    slides.map((slide) => cloneElement(slide, { key: `${name}${slide.key}`, style: { order }, copy: true }));

  return (
    <div className={cn("relative", className)}>
      <div
        ref={trackRef}
        data-no-motion
        className={cn("no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto", trackClassName)}
      >
        {loop ? [...slides.map((s) => cloneElement(s, { style: { order: 1 } })), ...copies("a", 0), ...copies("b", 2)] : slides}
      </div>
      {loop && (
        <div className={cn("pointer-events-none absolute top-1/2 flex -translate-y-1/2 justify-between", arrowOffset)}>
          <ArrowButton direction="prev" onClick={prev} className="pointer-events-auto" />
          <ArrowButton direction="next" onClick={next} className="pointer-events-auto" />
        </div>
      )}
    </div>
  );
}

export function CarouselSlide({ children, className, style, copy }: SlideProps) {
  return (
    <div className={cn("shrink-0 snap-start", className)} style={style} aria-hidden={copy || undefined}>
      {children}
    </div>
  );
}
