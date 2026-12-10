"use client";

import { useCallback, useEffect, useRef } from "react";

/**
 * Controller for the endless scroll-snap carousel (no external slider dependency).
 * The track holds three sets of `count` slides; the view is kept on the middle one.
 */
export function useCarousel<T extends HTMLElement = HTMLDivElement>(count: number) {
  const trackRef = useRef<T>(null);

  /** Width of one set of slides, including its gaps. */
  const setWidth = useCallback(() => {
    const el = trackRef.current;
    if (!el || count < 2 || el.children.length < count * 3) return 0;
    // DOM order is: real slides, copy shown before, copy shown after.
    const real = el.children[0] as HTMLElement;
    const before = el.children[count] as HTMLElement;
    return real.offsetLeft - before.offsetLeft;
  }, [count]);

  /** Jumps by a whole set (which looks identical) when the view has left the middle one. */
  const recentre = useCallback(() => {
    const el = trackRef.current;
    const width = setWidth();
    if (!el || !width) return;
    if (el.scrollLeft < width - 2) el.scrollLeft += width;
    else if (el.scrollLeft >= width * 2 - 2) el.scrollLeft -= width;
  }, [setWidth]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let known = setWidth();
    el.scrollLeft = known;

    let idle: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      clearTimeout(idle);
      idle = setTimeout(recentre, 150);
    };
    const onResize = () => {
      const width = setWidth();
      if (width !== known) el.scrollLeft = known = width;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(idle);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [recentre, setWidth]);

  const scrollBy = useCallback(
    (dir: 1 | -1) => {
      const el = trackRef.current;
      const first = el?.firstElementChild as HTMLElement | null;
      if (!el || !first) return;
      recentre();
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
      el.scrollBy({ left: dir * (first.offsetWidth + gap), behavior: "smooth" });
    },
    [recentre],
  );

  return { trackRef, prev: () => scrollBy(-1), next: () => scrollBy(1) };
}
