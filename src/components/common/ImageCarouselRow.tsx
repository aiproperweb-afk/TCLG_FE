import Image from "next/image";
import { Carousel, CarouselSlide } from "@/components/common/Carousel";
import type { MediaCard } from "@/types/content";

/** Title + carousel of photo cards with caption below (Figma: "Our International MICE Destinations"). */
export function ImageCarouselRow({ title, items }: { title: string; items: MediaCard[] }) {
  return (
    <section className="container-site py-12 md:py-16">
      <h2 className="heading-lg mb-8 text-center text-ink md:mb-10">{title}</h2>
      <Carousel trackClassName="gap-8" arrowOffset="left-3 right-3 top-[36%]">
        {items.map((d) => (
          <CarouselSlide key={d.title} className="basis-[80%] sm:basis-[calc(50%-16px)] lg:basis-[calc(33.333%-22px)]">
            <article className="flex flex-col gap-4">
              <div className="relative aspect-[379/252] overflow-hidden rounded-[12px]">
                <Image quality={90} src={d.image.src} alt={d.image.alt} fill sizes="(min-width:1024px) 380px, 80vw" className="object-cover" />
              </div>
              <h3 className="font-display text-2xl text-ink md:text-[28px]">{d.title}</h3>
            </article>
          </CarouselSlide>
        ))}
      </Carousel>
    </section>
  );
}
