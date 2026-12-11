import Image from "next/image";
import { VideoShowcase } from "@/components/common/VideoShowcase";
import { ButtonLink } from "@/components/ui/Button";
import { ROUTES } from "@/constants/routes";
import { iconFor } from "@/lib/cms/icons";
import { BusinessHeadAudio } from "./BusinessHeadAudio";

/* ---------------------------------------------------------------- Hero */

export const aboutHeroContent = {
  title: "Your Event, Sport and Travel Partner",
  background: { src: "/images/heroes/about.webp", alt: "The TCLG team" },
  showAudio: true,
};

export type AboutHeroContent = typeof aboutHeroContent;

export function AboutHero({ content = aboutHeroContent }: { content?: AboutHeroContent }) {
  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-night sm:min-h-[460px] sm:justify-end md:min-h-[576px] min-[1600px]:min-h-[660px]">
      <Image quality={90} src={content.background.src} alt={content.background.alt} width={1600} height={575} priority sizes="100vw" className="block h-auto w-full object-cover sm:absolute sm:inset-0 sm:-z-20 sm:h-full" />
      <div className="absolute inset-0 -z-10 bg-black/50 max-sm:hidden" />
      <div className="mx-auto flex w-full max-w-[1248px] flex-col gap-8 px-4 py-8 max-sm:items-center max-sm:text-center sm:pt-0 sm:pb-14 md:px-6 md:pb-20 lg:pl-[52px]">
        {content.showAudio && <BusinessHeadAudio />}
        <h1 className="heading-xl text-white">{content.title}</h1>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Intro */

export const aboutIntroContent = {
  title: "About TCLG",
  lead: "TCLG a premier Travel and Event Management company of Eastern India with over a decade of experience, has created a unique space among the clients it serves it caters to.",
  body: "The journey started with the travel division catering to domestic travel has since expended its wings to an event and sports management company, dealing not only with organising sporting events but also managing sports personalities for endorsement activities, sponsorship management is also an area of expertise. A young and vibrant team which specializes in corporate events in India and abroad, International conference Management, Corporate Travel Desk, destination wedding, charitable events organisation top-of-the-line artist are the top of the jewels of the organization. Meghdoot Sur believes in customers first and passes the same feeling to the team which tells them to take ownership and provide personalized service.",
  cta: { label: "Contact Us Now!", href: ROUTES.contact as string },
  image: { src: "/images/about/video-poster.webp", alt: "Audience at a TCLG concert" },
  /** An https:// link to an .mp4 file, or a file under /videos/. */
  videoUrl: "/videos/tclg-about.mp4",
};

export type AboutIntroContent = typeof aboutIntroContent;

export function AboutIntro({ content = aboutIntroContent }: { content?: AboutIntroContent }) {
  const { title, lead, body, cta, image, videoUrl } = content;
  const accent = title.endsWith(" TCLG");
  const video = /^(https:\/\/|\/videos\/)[^\s"'<>]+$/i.test(videoUrl) ? videoUrl : undefined;
  return (
    <section className="container-site py-12 md:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-[1.13fr_1fr] lg:gap-10">
        <div className="flex flex-col gap-5">
          <h2 className="heading-lg text-plum">
            {accent ? title.slice(0, -4) : title}
            {accent && <span className="text-[#8c8c8c]">TCLG</span>}
          </h2>
          {lead && <p className="text-xl leading-9 font-semibold text-plum md:text-2xl md:leading-9">{lead}</p>}
          {body && <p className="text-lg leading-[27px] text-plum">{body}</p>}
          {cta.label && (
            <ButtonLink href={cta.href || "#"} className="self-start">
              {cta.label}
            </ButtonLink>
          )}
        </div>
        <VideoShowcase compact poster={image.src} posterAlt={image.alt} videoSrc={video} title="TCLG" />
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Why choose us */

export const whyChooseUsContent = {
  title: "Why Choose Us?",
  description:
    "At TCLG, we offer a complete suite of event and hospitality solutions designed to create seamless, memorable experiences. From concept and design to production and on ground management, our expert team ensures flawless execution across every aspect hospitality, creative design, artist bookings, venue operations, and audio-visual setup delivering excellence with every event.",
  items: [
    { label: "Hospitality Services", icon: "Users" },
    { label: "Creative & Design Services", icon: "Lightbulb" },
    { label: "Print & Production", icon: "Printer" },
    { label: "International & Local Artist Bookings", icon: "Globe2" },
    { label: "Venue Operation & Management", icon: "ClipboardList" },
    { label: "Sound, Light & Audio-Visual", icon: "AudioLines" },
  ],
};

export type WhyChooseUsContent = typeof whyChooseUsContent;

export function WhyChooseUs({ content = whyChooseUsContent }: { content?: WhyChooseUsContent }) {
  return (
    <section className="container-wide py-8 md:py-12">
      <div className="rounded-[24px] bg-night px-5 py-14 text-center text-white md:px-[30px] md:pt-[100px] md:pb-20">
        <h2 className="heading-lg">{content.title}</h2>
        {content.description && (
          <p className="mx-auto mt-6 max-w-[1104px] text-lg text-white/80 md:text-xl md:leading-[30px]">{content.description}</p>
        )}
        <ul data-center className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {content.items.map(({ label, icon }, i) => {
            const Icon = iconFor(icon);
            return (
              <li key={i} className="flex flex-col items-center gap-5">
                <span className="grid size-24 place-items-center rounded-full border border-white/20 text-brand">
                  <Icon className="size-10" strokeWidth={1.5} />
                </span>
                <span className="max-w-[180px] font-display text-xl leading-6">{label}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Mission, vision, values */

export const missionVisionValuesContent = {
  items: [
    {
      title: "Our Mission",
      icon: "Rocket",
      text: "We strive to prepare a new generation Of Athlete with skill, knowledge, critical thinking, ethics, integrity & passion to succeed.",
    },
    {
      title: "Our Vision",
      icon: "Telescope",
      text: "We Strive To Play A Deeper & More Meaningful Role In The Athletes’ life- Influencing Them Both On & Off The Playing Fields.",
    },
    {
      title: "Our Values",
      icon: "Gem",
      text: "We are driven by integrity, commitment, and a customer-first mindset.",
    },
  ],
};

export type MissionVisionValuesContent = typeof missionVisionValuesContent;

export function MissionVisionValues({ content = missionVisionValuesContent }: { content?: MissionVisionValuesContent }) {
  return (
    <section className="container-site py-12 md:py-16">
      <div className="mx-auto grid max-w-[1170px] gap-5 md:grid-cols-3">
        {content.items.map(({ title, text, icon }, i) => {
          const Icon = iconFor(icon);
          return (
            <article key={i} className="flex flex-col items-center gap-[30px] border border-[#e1e4ea] bg-[#d6dde6]/20 p-7 text-center">
              <span className="grid size-[94px] place-items-center rounded-full bg-brand text-white">
                <Icon className="size-10" strokeWidth={1.5} />
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="font-display text-[28px] leading-[34px] text-night">{title}</h3>
                <p className="text-[17px] leading-[25.5px] text-night/80">{text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
