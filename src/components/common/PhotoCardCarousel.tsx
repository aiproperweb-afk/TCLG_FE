import Image from "next/image";
import { Carousel, CarouselSlide } from "@/components/common/Carousel";
import type { MediaCard } from "@/types/content";

/** Dark rounded section with a carousel of photo + caption cards (Wedding production, Decor, Signature events). */
export function PhotoCardCarousel({ title, cards }: { title: string; cards: MediaCard[] }) {
  return (
    <section className="container-wide py-8 md:py-12">
      <div className="rounded-[24px] bg-night px-4 py-12 text-white md:px-[35px] md:py-[70px]">
        <h2 className="heading-lg mb-10 text-center md:mb-14">{title}</h2>
        <Carousel arrowOffset="left-2 right-2 top-[30%] md:top-[28%]">
          {cards.map((c) => (
            <CarouselSlide key={c.title + c.image.src} className="basis-[80%] sm:basis-[45%] lg:basis-[calc(25%-12px)]">
              <article className="flex flex-col gap-5">
                <div className="relative aspect-[300/266] overflow-hidden rounded-[10px]">
                  <Image quality={90} src={c.image.src} alt={c.image.alt} fill sizes="(min-width:1024px) 300px, 80vw" className="object-cover" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-display text-2xl leading-[30px] md:text-[28px] md:leading-[34px]">{c.title}</h3>
                  {c.description && <p className="text-base md:text-lg">{c.description}</p>}
                </div>
              </article>
            </CarouselSlide>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
