import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ROUTES } from "@/constants/routes";
import { iconFor } from "@/lib/cms/icons";

type IconCard = { title: string; text: string; icon: string };

/** Section intro line under a heading (Figma: Figtree Light 22px). */
const intro = "max-w-[900px] font-figtree text-lg font-light md:text-[22px] md:leading-[1.5]";

/* ---------------------------------------------------------------- About */

export const corporateAboutContent = {
  eyebrow: "The rise of our organisation",
  title: "About.",
  titleAccent: "TCLG",
  image: { src: "/images/corporate/about.webp", alt: "TCLG team presenting an award on stage" },
  lead: "TCLG, a premier Travel and Event Management company of Eastern India with a decade of experience, has created a unique space in the minds of the huge populace it caters to.",
  paragraphs: [
    "The journey started with a travel division catering to domestic travel, and has since grown its wings into an event and sports management company — organising sporting events, managing sports personalities in endorsement activities, and handling sponsorship management.",
    "A young and vibrant team specialises in corporate events in India and abroad, international conference management, corporate travel desks, destination weddings, charitable events and top-of-the-line artist management. Meghdoot Sur believes in “customer first” and passes the same feeling to the team — take ownership and provide personalised service.",
  ],
};

export type CorporateAboutContent = typeof corporateAboutContent;

export function CorporateAbout({ content = corporateAboutContent }: { content?: CorporateAboutContent }) {
  const { eyebrow, title, titleAccent, image, lead, paragraphs } = content;
  return (
    <section className="container-site py-12 md:py-[100px]">
      <div className="grid gap-10 lg:grid-cols-[440px_1fr] lg:gap-20">
        <div className="flex flex-col gap-5">
          {eyebrow && <p className="font-figtree text-sm font-semibold tracking-[3px] text-brand uppercase">{eyebrow}</p>}
          <h2 className="heading-lg text-ink">
            {title} {titleAccent && <span className="text-muted">{titleAccent}</span>}
          </h2>
          <div className="relative aspect-[440/320] overflow-hidden lg:aspect-auto lg:min-h-[320px] lg:flex-1">
            <Image quality={90} src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 640px, 150vw" className="object-cover" />
          </div>
        </div>
        <div className="flex flex-col gap-5 font-figtree text-lg font-light text-ink md:text-xl md:leading-[1.55]">
          {lead && <p className="text-xl font-semibold md:text-2xl md:leading-[1.4]">{lead}</p>}
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Key objectives */

export const keyObjectivesContent = {
  eyebrow: "Things that matter the most",
  title: "Key Objectives",
  items: [
    {
      title: "Our Vision",
      icon: "Eye",
      text: "To be the leading company that offers the most creative, exceptional and unforgettable events — setting new benchmarks for corporate experiences in India and abroad, and the first choice for brands that value quality.",
    },
    {
      title: "Our Mission",
      icon: "Target",
      text: "Business continuity relies heavily on creativity. We incorporate cutting-edge technology to continuously improve our skills and services, providing the best solutions for the market’s growing demands.",
    },
    {
      title: "Our Values",
      icon: "Heart",
      text: "We honour every promise, from the first brief to the final bow. Fresh, original ideas that make every event memorable. Smart planning that respects your time and budget.",
    },
  ] as IconCard[],
};

export type KeyObjectivesContent = typeof keyObjectivesContent;

export function KeyObjectives({ content = keyObjectivesContent }: { content?: KeyObjectivesContent }) {
  return (
    <section className="container-site pt-6 pb-12 md:pt-10 md:pb-[100px]">
      <SectionHeading
        eyebrow={content.eyebrow || undefined}
        title={<span className="text-ink">{content.title}</span>}
        className="mb-10 md:mb-14"
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {content.items.map(({ title, text, icon }, i) => {
          const Icon = iconFor(icon);
          return (
            <article key={i} className="flex flex-col gap-5 rounded-[12px] bg-mist px-7 py-8 lg:px-9 lg:py-10">
              <span className="grid size-[72px] place-items-center rounded-[12px] bg-brand text-white max-md:self-center">
                <Icon className="size-8" />
              </span>
              <h3 className="font-display text-[28px] leading-[34px] text-ink">{title}</h3>
              <p className="font-figtree text-lg font-light leading-[1.55] text-ink">{text}</p>
            </article>
          );
        })}
      </div>
      <hr className="mt-16 border-black/10 md:mt-[100px]" />
    </section>
  );
}

/* ---------------------------------------------------------------- Why us */

export const whyUsContent = {
  eyebrow: "Experience the uniqueness",
  title: "Why Us?",
  description: "From concept to on-ground execution, here is what sets TCLG apart for corporate clients.",
  background: { src: "/images/corporate/why-us-bg.webp", alt: "" },
  items: [
    {
      title: "Creative",
      icon: "Lightbulb",
      text: "Knowing the target audience and what they care about, we offer an easy and effective way to plan marketing strategies based on customer demography, online behaviour, personal history, motivations and concerns.",
    },
    {
      title: "Strategic Approaches",
      icon: "Compass",
      text: "Our own in-house technical team plans brand and product launches, symposia and conferences with innovative yet practical approaches — staying relevant and up-to-date to secure the desired outcome.",
    },
    {
      title: "Trustworthy",
      icon: "ShieldCheck",
      text: "We understand the challenge of building brand awareness and justifying the overall budget, so we keep complete transparency with our clients to maintain credibility in the market.",
    },
    {
      title: "Relevant Budget",
      icon: "Wallet",
      text: "We bring attractive deals to our clients thanks to an in-house team of talented technicians and manpower, and a very long list of vendor tie-ups.",
    },
    {
      title: "Time Management",
      icon: "Clock",
      text: "We offer need-based services delivered well within the agreed time frame — every milestone planned, tracked and met.",
    },
  ] as IconCard[],
  promo: {
    title: "Planning your next corporate event?",
    text: "Tell us your goals and timeline — our team will craft a plan within your budget.",
    cta: { label: "Contact Us Now!", href: ROUTES.contact as string },
  },
};

export type WhyUsContent = typeof whyUsContent;

export function WhyUs({ content = whyUsContent }: { content?: WhyUsContent }) {
  const { eyebrow, title, description, background, items, promo } = content;
  return (
    <section className="relative isolate overflow-hidden bg-night py-16 text-white md:py-[100px]">
      {background.src && <Image quality={90} src={background.src} alt={background.alt} fill sizes="100vw" className="-z-10 object-cover opacity-[0.12]" />}
      <div className="container-site">
        <SectionHeading eyebrow={eyebrow || undefined} title={title} tone="light" description={description || undefined} descriptionClassName={`${intro} text-white`} className="mb-10 md:mb-14" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ title: itemTitle, text, icon }, i) => {
            const Icon = iconFor(icon);
            return (
              <article key={i} className="flex flex-col gap-[18px] rounded-[12px] border border-white/[0.12] bg-white/[0.12] px-7 py-8 lg:px-8 lg:py-9">
                <span className="grid size-16 place-items-center rounded-full border-[1.5px] border-brand text-brand max-md:self-center">
                  <Icon className="size-7" />
                </span>
                <h3 className="font-display text-[28px] leading-[34px]">{itemTitle}</h3>
                <p className="font-figtree text-[17px] leading-[1.6]">{text}</p>
              </article>
            );
          })}
          {promo.title && (
            <article className="flex flex-col gap-[18px] rounded-[12px] bg-brand px-7 py-8 lg:px-8 lg:py-9">
              <h3 className="font-display text-[28px] leading-[34px]">{promo.title}</h3>
              {promo.text && <p className="font-figtree text-[17px] leading-[1.55]">{promo.text}</p>}
              {promo.cta.label && (
                <ButtonLink href={promo.cta.href || "#"} variant="light" className="mt-auto self-start font-figtree">
                  {promo.cta.label}
                </ButtonLink>
              )}
            </article>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Business model */

export const businessModelContent = {
  eyebrow: "Planning · Designing · Branding · Hosting · Producing",
  title: "Business Model",
  description: "Specialised in planning, designing, branding, hosting and producing international events.",
  items: [
    {
      title: "Research",
      icon: "Search",
      text: "In-house tech specialists, conceptual artists and coordinators study your brief, audience and objectives.",
    },
    {
      title: "Teamwork",
      icon: "Users",
      text: "The event manager, supported by an equally zealous team of in-house specialists, adds their own magic.",
    },
    {
      title: "Happy Clients",
      icon: "Smile",
      text: "Be pampered by a passionate event management team committed to conceptualising a unique event.",
    },
  ] as IconCard[],
};

export type BusinessModelContent = typeof businessModelContent;

export function BusinessModel({ content = businessModelContent }: { content?: BusinessModelContent }) {
  return (
    <section className="bg-sand py-16 md:py-[100px]">
      <div className="container-site">
        <SectionHeading
          eyebrow={content.eyebrow || undefined}
          title={<span className="text-ink">{content.title}</span>}
          description={content.description || undefined}
          descriptionClassName={`${intro} text-ink`}
          className="mb-10 md:mb-14"
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {content.items.map(({ title, text, icon }, i) => {
            const Icon = iconFor(icon);
            return (
              <article key={i} className="flex flex-col gap-[18px] rounded-[12px] bg-white px-7 py-8 lg:px-8 lg:py-9">
                <div className="flex items-start justify-between max-md:relative max-md:w-full max-md:justify-center">
                  <span className="grid size-16 place-items-center rounded-[12px] bg-brand text-white">
                    <Icon className="size-7" />
                  </span>
                  <span className="font-figtree text-5xl font-semibold text-brand/35 max-md:absolute max-md:top-0 max-md:left-0">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display text-[28px] leading-[34px] text-ink">{title}</h3>
                <p className="font-figtree text-lg font-light leading-[1.55] text-ink">{text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
