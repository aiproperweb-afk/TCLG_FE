import Image from "next/image";

export const homeHeroContent = {
  background: { src: "/images/home/hero-bg.webp", alt: "India and Zimbabwe flags waved by fans in a packed stadium" },
  badge: {
    src: "/images/home/hero-cards.webp",
    alt: "Match venues: Eden Gardens, Kolkata on 3rd Jan 2027 and Wankhede Stadium, Mumbai on 9th Jan 2027",
  },
  eyebrow: "ODI Series",
  title: "India Vs Zimbabwe ODI Match",
  subtitle: "Hospitality Tickets Available With Us",
};

export type HomeHeroContent = typeof homeHeroContent;

export function HomeHero({ content = homeHeroContent }: { content?: HomeHeroContent }) {
  const { background, badge, eyebrow, title, subtitle } = content;
  return (
    <section className="relative isolate flex min-h-[520px] items-end overflow-hidden md:min-h-[572px]">
      <Image src={background.src} alt={background.alt} fill priority sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-black/40" />
      <div className="mx-auto flex w-full max-w-[943px] flex-col items-center gap-12 px-4 pt-24 pb-12 md:gap-[90px] md:pb-20">
        {badge.src && (
          <Image src={badge.src} alt={badge.alt} width={850} height={294} className="h-auto w-[300px] md:w-[425px]" />
        )}
        <div className="flex w-full flex-col gap-2.5 text-white">
          {eyebrow && <p className="font-sans text-base font-bold uppercase md:text-xl">{eyebrow}</p>}
          <h1 className="font-display text-4xl leading-tight tracking-[-0.9px] md:text-[56px] md:leading-[64px]">{title}</h1>
          {subtitle && <p className="font-figtree text-xl font-semibold tracking-[-0.9px] md:text-[30px]">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}
