"use client";

import Image from "next/image";
import { useEffect, useState, type KeyboardEvent } from "react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { homeHeroContent, type HomeHeroContent, type HomeHeroSlide } from "@/content/home/hero.content";
import { cn } from "@/lib/utils";

/** How long each banner stays before the next one slides in. */
const AUTOPLAY_MS = 5000;

/** Home page hero: full-width slides that advance by themselves, or with the arrows, dots and arrow keys. */
export function HomeHero({ content = homeHeroContent }: { content?: HomeHeroContent }) {
  const slides = content.slides;
  const count = slides.length;
  const [{ index, previous, direction }, setState] = useState({ index: 0, previous: -1, direction: 1 });
  const [paused, setPaused] = useState(false);

  const show = (next: number, dir: 1 | -1) =>
    setState((current) => {
      const target = (next + count) % count;
      return target === current.index ? current : { index: target, previous: current.index, direction: dir };
    });
  const step = (dir: 1 | -1) => show(index + dir, dir);

  useEffect(() => {
    if (paused || count < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      if (!document.hidden) setState((c) => ({ index: (c.index + 1) % count, previous: c.index, direction: 1 }));
    }, AUTOPLAY_MS);
    return () => clearTimeout(timer);
    // `index` restarts the wait after every change, including manual ones.
  }, [index, paused, count]);

  // A hidden tab skips its turn above; wake the timer when it is shown again.
  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  if (count === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured events"
      onKeyDown={onKeyDown}
      // Wait while someone is using a control, so the banner does not move under them.
      onFocus={(event) => event.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
      data-no-motion
      // overflow-clip (not hidden): a clipped box cannot be scrolled sideways by focus or find-in-page.
      className="relative isolate overflow-clip"
    >
      {/* All slides share one cell; only the incoming and outgoing ones are drawn. */}
      <div className="grid grid-cols-1">
        {slides.map((slide, i) => (
          <Slide
            key={i}
            slide={slide}
            position={i}
            count={count}
            active={i === index}
            motion={
              i === index && previous >= 0
                ? direction > 0 ? "hero-in-right" : "hero-in-left"
                : i === previous
                  ? direction > 0 ? "hero-out-left" : "hero-out-right"
                  : i === index ? "" : "invisible"
            }
          />
        ))}
      </div>

      {count > 1 && (
        <>
          <ArrowButton
            direction="prev"
            aria-label="Previous slide"
            onClick={() => step(-1)}
            className="absolute bottom-2 left-3 z-10 md:bottom-4 md:left-8 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2"
          />
          <ArrowButton
            direction="next"
            aria-label="Next slide"
            onClick={() => step(1)}
            className="absolute right-3 bottom-2 z-10 md:right-8 md:bottom-4 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2"
          />
          <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-2 md:bottom-6">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => show(i, i > index ? 1 : -1)}
                className={cn(
                  "h-2 rounded-full bg-white/50 transition-all hover:bg-white/80",
                  i === index ? "w-7 bg-white" : "w-2",
                )}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

function Slide({
  slide,
  position,
  count,
  active,
  motion,
}: {
  slide: HomeHeroSlide;
  position: number;
  count: number;
  active: boolean;
  motion: string;
}) {
  const { background, eyebrow, title, subtitle } = slide;
  // Only the first slide carries the page's main heading.
  const Heading = position === 0 ? "h1" : "h2";

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${position + 1} of ${count}`}
      aria-hidden={!active}
      inert={!active}
      className={cn("relative isolate flex w-full flex-col bg-night [grid-area:1/1] sm:min-h-[520px] sm:justify-end sm:bg-transparent md:min-h-[572px] min-[1600px]:min-h-[660px]", motion)}
    >
      <Image
        src={background.src}
        alt={background.alt}
        width={2000}
        height={781}
        // Later slides are off-screen at first; load them up front so sliding never shows a blank frame.
        priority={position === 0}
        loading={position === 0 ? undefined : "eager"}
        sizes="(max-width: 768px) 340vw, 100vw"
        quality={90}
        className="block h-auto w-full object-cover sm:absolute sm:inset-0 sm:-z-20 sm:h-full"
      />
      {/* Shade only behind the text, so artwork baked into the upper part of the image stays bright. */}
      <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-3/4 sm:block bg-gradient-to-t from-black/80 to-transparent" />
      <div className="mx-auto flex w-full max-w-[943px] flex-col items-center px-5 pt-5 pb-[72px] sm:pt-24 md:px-8 md:pb-24 lg:px-4 lg:pb-20">
        <div className="flex w-full flex-col gap-2.5 text-white">
          {eyebrow && <p className="font-sans text-base font-bold uppercase md:text-xl">{eyebrow}</p>}
          <Heading className="font-display text-3xl leading-tight tracking-[-0.9px] sm:text-4xl md:text-[56px] md:leading-[64px]">
            {title}
          </Heading>
          {subtitle && <p className="font-figtree text-lg font-semibold tracking-[-0.5px] sm:text-xl md:text-[30px] md:tracking-[-0.9px]">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
