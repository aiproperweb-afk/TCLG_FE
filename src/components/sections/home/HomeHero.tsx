"use client";

import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { homeHeroContent, type HomeHeroContent, type HomeHeroSlide } from "@/content/home/hero.content";
import { cn } from "@/lib/utils";

/** Home page hero: full-width slides moved with the arrows on either side (or the dots / arrow keys). */
export function HomeHero({ content = homeHeroContent }: { content?: HomeHeroContent }) {
  const slides = content.slides;
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const go = (next: number) => setIndex((next + count) % count);

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") go(index - 1);
    if (event.key === "ArrowRight") go(index + 1);
  };

  if (count === 0) return null;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured events"
      onKeyDown={onKeyDown}
      // overflow-clip (not hidden): a clipped box cannot be scrolled sideways by focus or find-in-page.
      className="relative isolate overflow-clip"
    >
      <div
        className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, i) => (
          <Slide key={i} slide={slide} position={i} count={count} active={i === index} />
        ))}
      </div>

      {count > 1 && (
        <>
          <ArrowButton
            direction="prev"
            aria-label="Previous slide"
            onClick={() => go(index - 1)}
            className="absolute top-1/2 left-3 z-10 -translate-y-1/2 md:left-8"
          />
          <ArrowButton
            direction="next"
            aria-label="Next slide"
            onClick={() => go(index + 1)}
            className="absolute top-1/2 right-3 z-10 -translate-y-1/2 md:right-8"
          />
          <div className="absolute inset-x-0 bottom-4 z-10 flex justify-center gap-2 md:bottom-6">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => go(i)}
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
}: {
  slide: HomeHeroSlide;
  position: number;
  count: number;
  active: boolean;
}) {
  const { background, badge, eyebrow, title, subtitle } = slide;
  // Only the first slide carries the page's main heading.
  const Heading = position === 0 ? "h1" : "h2";

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${position + 1} of ${count}`}
      aria-hidden={!active}
      inert={!active}
      className="relative isolate flex min-h-[520px] w-full shrink-0 items-end md:min-h-[572px]"
    >
      <Image
        src={background.src}
        alt={background.alt}
        fill
        // Later slides are off-screen at first; load them up front so sliding never shows a blank frame.
        priority={position === 0}
        loading={position === 0 ? undefined : "eager"}
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-black/40" />
      <div className="mx-auto flex w-full max-w-[943px] flex-col items-center gap-12 px-16 pt-24 pb-14 md:gap-[90px] md:px-4 md:pb-20">
        {badge.src && (
          <Image
            src={badge.src}
            alt={badge.alt}
            width={850}
            height={294}
            loading="eager"
            className="h-auto w-[300px] md:w-[425px]"
          />
        )}
        <div className="flex w-full flex-col gap-2.5 text-white">
          {eyebrow && <p className="font-sans text-base font-bold uppercase md:text-xl">{eyebrow}</p>}
          <Heading className="font-display text-4xl leading-tight tracking-[-0.9px] md:text-[56px] md:leading-[64px]">
            {title}
          </Heading>
          {subtitle && <p className="font-figtree text-xl font-semibold tracking-[-0.9px] md:text-[30px]">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}
