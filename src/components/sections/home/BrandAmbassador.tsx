import Image from "next/image";
import { Carousel, CarouselSlide } from "@/components/common/Carousel";
import { ButtonLink } from "@/components/ui/Button";
import { AMBASSADORS } from "@/constants/content/home";
import { ROUTES } from "@/constants/routes";

export const brandAmbassadorContent = {
  title: "Choose your Brand Ambassador",
  subtitle: "We help you finding next face for your brand",
  description:
    "Celebrity endorsements bring powerful visibility and credibility to your brand. By partnering with well-known personalities who align with your values, you can create authentic connections, amplify your message, and influence audiences more effectively. A trusted celebrity face not only elevates brand recognition but also strengthens consumer confidence and drives meaningful engagement.",
  cta: { label: "Explore Now", href: ROUTES.contact as string },
  ambassadors: AMBASSADORS.map(({ title, image }) => ({ title, image })),
};

export type BrandAmbassadorContent = typeof brandAmbassadorContent;

export function BrandAmbassador({ content = brandAmbassadorContent }: { content?: BrandAmbassadorContent }) {
  const { title, subtitle, description, cta, ambassadors } = content;
  return (
    <section className="container-wide py-12 md:py-20">
      <div className="relative grid gap-10 overflow-hidden rounded-[24px] bg-night p-6 text-white md:p-12 lg:grid-cols-2 lg:items-center lg:gap-14 lg:py-[90px] lg:pr-12 lg:pl-[63px] xl:grid-cols-[497px_1fr]">
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-[17%] h-1/2 w-[27%] bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:10px_10px]"
        />
        <div className="relative flex flex-col gap-8">
          <div className="flex flex-col gap-5">
            <h2 className="heading-lg">{title}</h2>
            {subtitle && <p className="font-display text-2xl md:text-[29px]">{subtitle}</p>}
          </div>
          {description && <p className="text-base md:text-lg">{description}</p>}
          {cta.label && (
            <ButtonLink href={cta.href || "#"} className="self-start">
              {cta.label}
            </ButtonLink>
          )}
        </div>

        <Carousel className="relative" arrowOffset="-left-2 -right-2 md:-left-6 md:-right-6">
          {ambassadors.map((a, i) => (
            <CarouselSlide key={i} className="basis-[75%] sm:basis-[calc(50%-8px)]">
              <div className="relative aspect-[314/604] overflow-hidden rounded-[9px]">
                <Image quality={90} src={a.image.src} alt={a.image.alt} fill sizes="(min-width:1024px) 420px, 90vw" className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black to-transparent" />
                <span className="absolute bottom-[14%] left-1/2 -translate-x-1/2 rounded-full bg-white/20 px-4 py-2.5 font-display text-base whitespace-nowrap backdrop-blur-sm sm:text-lg xl:px-7 xl:py-3.5 xl:text-[20px]">
                  {a.title}
                </span>
              </div>
            </CarouselSlide>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
