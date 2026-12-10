import Image from "next/image";
import { Carousel, CarouselSlide } from "@/components/common/Carousel";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TOP_DESTINATIONS } from "@/constants/content/home";
import { ROUTES } from "@/constants/routes";

export const topDestinationsContent = {
  title: "Top Destinations",
  description:
    "Discover some of the world’s most sought-after travel spots, each offering unique culture, adventure, and unforgettable experiences. Whether you’re drawn to pristine beaches, vibrant cities, or breathtaking landscapes, our top destinations are curated to inspire your next journey.",
  cta: { label: "View All Destinations", href: ROUTES.services.luxuryTravel as string },
  destinations: TOP_DESTINATIONS.map(({ title, description = "", image }) => ({ title, description, image })),
};

export type TopDestinationsContent = typeof topDestinationsContent;

export function TopDestinations({ content = topDestinationsContent }: { content?: TopDestinationsContent }) {
  const { title, description, cta, destinations } = content;
  return (
    <section className="py-12 md:py-20">
      <div className="container-site mb-10 flex flex-col items-center gap-5 md:mb-[46px]">
        <SectionHeading title={title} description={description} />
        {cta.label && <ButtonLink href={cta.href || "#"}>{cta.label}</ButtonLink>}
      </div>

      <Carousel
        trackClassName="gap-1 px-4 md:px-[8vw] scroll-px-4 md:scroll-px-[8vw]"
        arrowOffset="left-4 right-4 md:left-[calc(8vw+16px)] md:right-[calc(8vw+16px)]"
      >
        {destinations.map((d, i) => (
          <CarouselSlide key={i} className="w-[80vw] max-w-[385px]">
            <article className="group relative h-[460px] overflow-hidden rounded-[10px] md:h-[567px]">
              <Image quality={90} src={d.image.src} alt={d.image.alt} fill sizes="(min-width:640px) 900px, 220vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 h-[200px] bg-gradient-to-b from-transparent to-black/80" />
              <div className="absolute inset-x-[30px] bottom-8 flex flex-col gap-2.5 text-white">
                <h3 className="font-display text-[28px]">{d.title}</h3>
                {d.description && <p className="text-base md:text-lg">{d.description}</p>}
              </div>
            </article>
          </CarouselSlide>
        ))}
      </Carousel>
    </section>
  );
}
