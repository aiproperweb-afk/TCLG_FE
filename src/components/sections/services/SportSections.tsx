import Image from "next/image";
import { SPORT } from "@/constants/content/services";

/* ---------------------------------------------------------------- Mission & vision */

export const missionVisionContent = {
  title: "Mission & Vision",
  image: { src: "/images/sport/mission-fans.webp", alt: "Excited football fans cheering" },
  lead: "At TCLG, we envision a future where every athlete is empowered to unlock their full potential—physically, mentally, and ethically.",
  paragraphs: [
    "We aspire to shape a new generation of champions who not only excel in their sport but also embody integrity, leadership, and resilience in every aspect of life. Our vision is to become a transformative force in the athletic world, inspiring individuals to rise above challenges, embrace continuous growth, and create a meaningful impact on and off the playing fields.",
    "Our mission is rooted in a deep commitment to developing well-rounded athletes equipped with the essential skills, knowledge, and values to excel and sustain long-term success. Through structured training, critical thinking development, and character-building initiatives, we strive to nurture athletes who demonstrate discipline, passion, and respect for the game.",
  ],
};

export type MissionVisionContent = typeof missionVisionContent;

export function MissionVision({ content = missionVisionContent }: { content?: MissionVisionContent }) {
  const { title, image, lead, paragraphs } = content;
  return (
    <section className="container-site py-12 md:py-[100px]">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-6">
          <h2 className="heading-lg text-ink">{title}</h2>
          <div className="relative aspect-[584/390] overflow-hidden rounded-[24px]">
            <Image quality={90} src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
          </div>
          {lead && <p className="font-figtree text-xl leading-[1.4] text-ink md:text-[28px]">{lead}</p>}
        </div>
        <div className="flex flex-col gap-6 font-figtree text-lg font-light leading-[1.6] text-ink md:text-xl lg:pt-2">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Connecting sport */

export const connectingSportContent = {
  title: "Connecting Sport.\nPowering Possibility.",
  lead: "Sport is a universal language. It cuts across borders, cultures, and beliefs—bringing people together through shared emotion, ambition, and pride. At TCLG, we believe sport is more than competition; it is a force that inspires connection, movement, and progress.",
  paragraphs: [
    "From the roar of the crowd to the silence before a decisive moment, sport creates experiences that are deeply personal and unforgettable. A last-second goal, a championship point, a historic comeback—these moments unite millions of fans across stadiums, screens, and digital platforms around the world.",
    "We stand alongside sports fans everywhere, driven by their energy, loyalty, and passion. This connection fuels everything we do. Sport is not just part of our business—it is at the core of our purpose.",
    "As sport continues to evolve on the global stage, TCLG plays an active role in shaping its future. We are committed to expanding reach, creating opportunity, and building bridges between regions, leagues, and audiences.",
  ],
  banner: { src: "/images/sport/crowd.webp", alt: "Crowd of fans celebrating in a stadium" },
};

export type ConnectingSportContent = typeof connectingSportContent;

export function ConnectingSport({ content = connectingSportContent }: { content?: ConnectingSportContent }) {
  const { title, lead, paragraphs, banner } = content;
  return (
    <section className="border-t border-[#e6e6e6] pt-12 md:pt-[100px]">
      <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-6">
          <h2 className="heading-lg whitespace-pre-line text-ink">{title}</h2>
          {lead && <p className="font-figtree text-xl leading-[1.45] text-ink md:text-[26px]">{lead}</p>}
        </div>
        <div className="flex flex-col gap-6 font-figtree text-lg font-light leading-[1.6] text-ink md:text-xl">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
      {banner.src && (
        <div className="relative mt-8 aspect-[1440/420] w-full">
          <Image quality={90} src={banner.src} alt={banner.alt} fill sizes="100vw" className="object-cover object-bottom" />
        </div>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------- Football business */

export const footballBusinessContent = {
  title: "Shaping the Future of Football Business Across Asia",
  image: { src: "/images/sport/football-collage.webp", alt: "Football players and team celebrations collage" },
  lead: "TCLG sits at the heart of Asia’s football ecosystem, connecting rights holders, brands, leagues, and fans across one of the world’s fastest-growing sports markets.",
  paragraphs: [
    "With deep regional expertise and a global outlook, we help football properties grow beyond borders and enable international partners to succeed in Asia.",
    "Working across the full sports value chain—from strategy and rights to content and events—we create lasting commercial impact.",
    "TCLG is the trusted partner linking Asia to the global game.",
  ],
};

export type FootballBusinessContent = typeof footballBusinessContent;

export function FootballBusiness({ content = footballBusinessContent }: { content?: FootballBusinessContent }) {
  const { title, image, lead, paragraphs } = content;
  return (
    <section className="bg-sand py-16 md:py-[100px]">
      <div className="container-site grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-8">
          <h2 className="heading-lg text-ink">{title}</h2>
          <div className="relative aspect-[584/362] overflow-hidden">
            <Image quality={90} src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 560px, 100vw" className="object-cover" />
          </div>
        </div>
        <div className="flex flex-col gap-7 font-figtree text-lg font-light leading-[1.6] text-ink md:text-xl">
          {lead && <p className="border-b-2 border-brand pb-7 text-xl leading-[1.5] font-semibold md:text-2xl">{lead}</p>}
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Keynote */

export const keynoteContent = {
  watermark: "2027",
  title: "Keynote",
  cities: { src: "/images/sport/keynote-cities.webp", alt: "Singapore, Beijing, London and Kuala Lumpur" },
  quote:
    "“The Difference between a successful person and others is not a lack of strength, not a lack of knowledge, but rather a lack of will.”",
  author: "- VINCENT T. LOMBARDI",
  map: { src: "/images/sport/keynote-map.webp", alt: "Globe showing TCLG's partner network from Kolkata" },
  networkBefore:
    "From our headquarters in Kolkata, India, through our various Partner organizations across different continents, we have been able to extend our business network to",
  network: SPORT.network,
  networkAfter:
    ". Our team of experienced professionals who are passionate about sport, are constantly providing unique solutions to our clients.",
};

export type KeynoteContent = typeof keynoteContent;

export function Keynote({ content = keynoteContent }: { content?: KeynoteContent }) {
  const { watermark, title, cities, quote, author, map, networkBefore, network, networkAfter } = content;
  return (
    <section className="container-site py-16 md:py-[100px]">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative flex min-w-0 flex-col gap-8 overflow-hidden">
          {/* The box is sized from the year's font size, so the digits are never trimmed. */}
          <div className="relative h-[calc(var(--year)*0.95)] [--year:min(46vw,170px)] md:[--year:240px] lg:[--year:clamp(180px,19vw,270px)]">
            <span
              aria-hidden
              className="pointer-events-none absolute top-0 left-0 max-md:inset-x-0 text-[length:var(--year)] leading-none text-[#ededed] select-none [font-family:Impact,var(--font-anton),sans-serif]"
            >
              {watermark}
            </span>
            <h2 className="heading-lg absolute bottom-2 left-0 max-md:inset-x-0 text-ink">{title}</h2>
          </div>
          <div className="relative aspect-[584/201] overflow-hidden">
            <Image quality={90} src={cities.src} alt={cities.alt} fill sizes="(min-width:1024px) 520px, 100vw" className="object-cover" />
          </div>
          <blockquote className="flex flex-col gap-5">
            <p className="font-figtree text-xl leading-[1.4] text-ink md:text-[28px]">{quote}</p>
            {author && <footer className="font-figtree text-lg font-semibold tracking-[1px] text-brand">{author}</footer>}
          </blockquote>
        </div>
        <div className="flex flex-col justify-end gap-6 lg:border-l-[3px] lg:border-brand lg:pl-16">
          <div className="relative aspect-[558/457] overflow-hidden bg-[#e6e6e6]">
            <Image quality={90} src={map.src} alt={map.alt} fill sizes="(min-width:1024px) 520px, 100vw" className="object-contain" />
          </div>
          <p className="font-figtree text-lg font-light leading-[1.6] text-ink md:text-xl">
            {networkBefore} <strong className="font-semibold">{network}</strong>
            {networkAfter}
          </p>
        </div>
      </div>
    </section>
  );
}
