import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ROUTES } from "@/constants/routes";
import { iconFor } from "@/lib/cms/icons";

type IconCard = { title: string; text: string; icon: string };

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
    <section className="container-site py-12 md:py-20">
      <div className="grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-16">
        <div className="flex flex-col gap-5">
          {eyebrow && <p className="font-figtree text-xs font-semibold tracking-[0.2em] text-brand uppercase">{eyebrow}</p>}
          <h2 className="heading-lg text-ink">
            {title} {titleAccent && <span className="text-muted">{titleAccent}</span>}
          </h2>
          <div className="relative aspect-[400/285] overflow-hidden">
            <Image quality={90} src={image.src} alt={image.alt} fill sizes="400px" className="object-cover" />
          </div>
        </div>
        <div className="flex flex-col gap-5 font-figtree text-base text-ink/80 lg:pt-1">
          {lead && <p className="text-lg font-semibold text-ink md:text-xl">{lead}</p>}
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
      text: "To be the leading company that offers the most creative, exceptional and unforgettable events.",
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
    <section className="container-site py-12 md:py-16">
      <SectionHeading
        eyebrow={content.eyebrow || undefined}
        title={<span className="text-ink">{content.title}</span>}
        className="mb-10 md:mb-12"
      />
      <div className="grid gap-4 md:grid-cols-3">
        {content.items.map(({ title, text, icon }, i) => {
          const Icon = iconFor(icon);
          return (
            <article key={i} className="flex min-h-[280px] flex-col gap-4 rounded-[12px] bg-mist p-7 md:min-h-[360px]">
              <span className="mb-3 grid size-11 place-items-center rounded-md bg-brand text-white">
                <Icon className="size-5" />
              </span>
              <h3 className="font-display text-2xl text-ink">{title}</h3>
              <p className="font-figtree text-sm leading-relaxed text-ink/80 md:text-[15px]">{text}</p>
            </article>
          );
        })}
      </div>
      <hr className="mt-16 border-black/10 md:mt-24" />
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
    <section className="relative isolate overflow-hidden bg-night py-16 text-white md:py-24">
      {background.src && <Image quality={90} src={background.src} alt={background.alt} fill sizes="100vw" className="-z-10 object-cover opacity-25" />}
      <div className="container-site">
        <SectionHeading eyebrow={eyebrow || undefined} title={title} tone="light" description={description || undefined} className="mb-10 md:mb-14" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ title: itemTitle, text, icon }, i) => {
            const Icon = iconFor(icon);
            return (
              <article key={i} className="flex flex-col gap-4 rounded-[10px] border border-white/10 bg-white/[0.06] p-7">
                <span className="grid size-11 place-items-center rounded-full border border-brand text-brand">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-display text-2xl">{itemTitle}</h3>
                <p className="font-figtree text-sm leading-relaxed text-white/90">{text}</p>
              </article>
            );
          })}
          {promo.title && (
            <article className="flex flex-col gap-4 rounded-[10px] bg-brand p-7">
              <h3 className="font-display text-2xl leading-snug">{promo.title}</h3>
              {promo.text && <p className="font-figtree text-sm text-white/90">{promo.text}</p>}
              {promo.cta.label && (
                <ButtonLink href={promo.cta.href || "#"} variant="light" size="sm" className="mt-auto self-start text-sm">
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
    <section className="bg-sand py-16 md:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow={content.eyebrow || undefined}
          title={<span className="text-ink">{content.title}</span>}
          description={content.description ? <span className="text-ink">{content.description}</span> : undefined}
          className="mb-10 md:mb-14"
        />
        <div className="grid gap-4 md:grid-cols-3">
          {content.items.map(({ title, text, icon }, i) => {
            const Icon = iconFor(icon);
            return (
              <article key={i} className="flex flex-col gap-4 rounded-[12px] bg-white p-7">
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-md bg-brand text-white">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-display text-4xl text-brand/40">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display text-2xl text-ink">{title}</h3>
                <p className="font-figtree text-sm leading-relaxed text-ink/80">{text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
