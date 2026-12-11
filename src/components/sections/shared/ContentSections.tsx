import Image from "next/image";
import { Fragment } from "react";
import { ContactForm } from "@/components/common/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ROUTES } from "@/constants/routes";
import { iconFor } from "@/lib/cms/icons";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

/* ---------------------------------------------------------------- Intro text */

export const introTextContent = {
  title: "The Art of Every Event",
  text: "Have a question or want to work together? We'd love to hear from you. Reach out using the form below or contact us directly.",
  /** The page's main heading (h1) rather than a section heading. */
  pageTitle: false,
};

export type IntroTextContent = typeof introTextContent;

export function IntroText({ content = introTextContent }: { content?: IntroTextContent }) {
  const Heading = content.pageTitle ? "h1" : "h2";
  return (
    <section className={cn("container-site text-center", content.pageTitle ? "py-14 md:py-[70px]" : "py-10 md:py-14")}>
      <Heading className={cn(content.pageTitle ? "heading-xl" : "heading-lg", "text-black")}>{content.title}</Heading>
      {content.text && (
        <p className="mx-auto mt-6 max-w-[1000px] font-figtree text-lg tracking-[-0.5px] text-ink capitalize md:text-2xl">
          {content.text}
        </p>
      )}
    </section>
  );
}

/* ---------------------------------------------------------------- Call to action */

export const ctaBannerContent = {
  eyebrow: "Let’s plan together",
  title: "Ready to create your next unforgettable experience?",
  text: "Tell us about your event, trip or sporting getaway — our team will get back to you within one working day.",
  primary: { label: "Contact Us Now!", href: ROUTES.contact as string },
  secondary: { label: "See Our Events", href: ROUTES.events as string },
  background: { src: "/images/contact/venue-bg.webp", alt: "" },
};

export type CtaBannerContent = typeof ctaBannerContent;

export function CtaBanner({ content = ctaBannerContent }: { content?: CtaBannerContent }) {
  const { eyebrow, title, text, primary, secondary, background } = content;
  return (
    <section className="container-wide py-12 md:py-16">
      <div className="relative isolate overflow-hidden rounded-[24px] bg-night px-6 py-14 text-center text-white md:px-16 md:py-20">
        {background.src && (
          <Image quality={90} src={background.src} alt={background.alt} fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        )}
        {eyebrow && <p className="font-figtree text-xs font-semibold tracking-[0.2em] text-brand uppercase">{eyebrow}</p>}
        <h2 className="heading-lg mx-auto mt-4 max-w-[820px]">{title}</h2>
        {text && <p className="mx-auto mt-5 max-w-[680px] font-figtree text-lg text-white/80">{text}</p>}
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {primary.label && <ButtonLink href={primary.href || "#"}>{primary.label}</ButtonLink>}
          {secondary.label && (
            <ButtonLink href={secondary.href || "#"} variant="light">
              {secondary.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- FAQ */

export const faqContent = {
  eyebrow: "Good to know",
  title: "Frequently Asked Questions",
  items: [
    {
      question: "How early should we start planning a corporate event?",
      answer: "Ideally three to six months ahead for large conferences and incentives; smaller gatherings can be arranged in a few weeks.",
    },
    {
      question: "Do you handle travel, visas and hotel bookings?",
      answer: "Yes. Our travel desk manages flights, charters, visas, transfers and accommodation for individuals and groups.",
    },
    {
      question: "Can you organise events outside India?",
      answer: "Absolutely — we work with partners in over 100 destinations for MICE trips, destination weddings and sports hospitality.",
    },
  ],
};

export type FaqContent = typeof faqContent;

export function FaqSection({ content = faqContent }: { content?: FaqContent }) {
  return (
    <section className="container-site py-12 md:py-20">
      <SectionHeading eyebrow={content.eyebrow || undefined} title={content.title} className="mb-10 md:mb-12" />
      <div className="mx-auto flex max-w-[900px] flex-col divide-y divide-black/10 border-y border-black/10">
        {content.items.map((item, i) => (
          <details key={i} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl text-ink md:text-2xl">
              {item.question}
              <span aria-hidden className="text-2xl text-brand transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 font-figtree text-base leading-relaxed text-ink/80">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Testimonials */

export const testimonialsContent = {
  eyebrow: "Kind words",
  title: "What Our Clients Say",
  items: [
    {
      quote: "TCLG handled our annual conference end to end — flawless logistics and a team that was always a step ahead.",
      name: "Client name",
      role: "Head of HR, Company",
    },
    {
      quote: "Our destination wedding felt effortless. Every ceremony, every transfer, every detail was taken care of.",
      name: "Client name",
      role: "Wedding client",
    },
    {
      quote: "The match-day hospitality package was a once-in-a-lifetime experience for our partners.",
      name: "Client name",
      role: "Marketing Director, Company",
    },
  ],
};

export type TestimonialsContent = typeof testimonialsContent;

export function Testimonials({ content = testimonialsContent }: { content?: TestimonialsContent }) {
  return (
    <section className="bg-sand py-16 md:py-24">
      <div className="container-site">
        <SectionHeading eyebrow={content.eyebrow || undefined} title={content.title} className="mb-10 md:mb-14" />
        <div className="grid gap-5 md:grid-cols-3">
          {content.items.map((item, i) => (
            <figure key={i} className="flex flex-col gap-5 rounded-[12px] bg-white p-7">
              <span aria-hidden className="font-display text-5xl leading-none text-brand">
                “
              </span>
              <blockquote className="font-figtree text-base leading-relaxed text-ink/80">{item.quote}</blockquote>
              <figcaption className="mt-auto">
                <p className="font-display text-xl text-ink">{item.name}</p>
                {item.role && <p className="text-sm text-ink/60">{item.role}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Contact page panel */

const tel = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;

/** Keeps each of several " / " separated numbers on one line. */
const phoneNumbers = (value: string) =>
  value.split(" / ").map((number, i) => (
    <Fragment key={i}>
      {i > 0 && " / "}
      <span className="inline-block whitespace-nowrap">{number}</span>
    </Fragment>
  ));

export const contactPanelContent = {
  title: "Contact Us!",
  text: "Let’s turn your ideas into memorable experiences. Get in touch with our team to discuss your event, travel, or sporting requirements.",
  submitLabel: "Submit Enquiry",
  infoTitle: "Contact Information",
  rows: [
    { label: "Registered Office:", value: siteConfig.offices.registered.short as string, href: "", icon: "MapPin" },
    { label: "Corporate Office:", value: siteConfig.offices.corporate.short as string, href: "", icon: "MapPin" },
    { label: "Email:", value: siteConfig.email as string, href: `mailto:${siteConfig.email}`, icon: "Mail" },
    { label: "Phone Number:", value: siteConfig.phones.join(" / "), href: tel(siteConfig.phones[0]), icon: "Phone" },
    { label: "Visit Us On:", value: siteConfig.website as string, href: `https://${siteConfig.website}`, icon: "Globe" },
  ],
};

export type ContactPanelContent = typeof contactPanelContent;

/** Contact page: enquiry form beside the contact information card. */
export function ContactPanel({ content = contactPanelContent }: { content?: ContactPanelContent }) {
  return (
    <section className="container-site pb-16 md:pb-24">
      <div className="mx-auto grid max-w-[1200px] items-start gap-10 lg:grid-cols-[470px_1fr] lg:gap-[100px]">
        <div className="flex flex-col gap-6">
          <h2 className="font-display text-4xl tracking-[-0.9px] text-ink md:text-5xl">{content.title}</h2>
          {content.text && <p className="font-figtree text-lg tracking-[-0.5px] text-ink">{content.text}</p>}
          <ContactForm size="lg" submitLabel={content.submitLabel || undefined} />
        </div>
        <aside className="rounded-[24px] bg-mist p-6 md:p-[50px]">
          <h2 className="mb-6 font-display text-[28px] text-ink">{content.infoTitle}</h2>
          <ul className="flex flex-col">
            {content.rows.map(({ label, value, href, icon }, i) => {
              const Icon = iconFor(icon);
              return (
                <li key={i} className={`pt-2.5 pb-5 ${i < content.rows.length - 1 ? "border-b border-[#d6d9e0]" : ""}`}>
                  <p className="flex items-center gap-2.5 py-2 font-figtree text-lg text-plum">
                    <Icon className="size-4 fill-plum text-mist" /> {label}
                  </p>
                  {href ? (
                    <a href={href} className="font-figtree text-lg font-semibold whitespace-pre-wrap text-[#211e23] hover:text-brand">
                      {href.startsWith("tel:") ? phoneNumbers(value) : value}
                    </a>
                  ) : (
                    <p className="font-figtree text-lg font-semibold whitespace-pre-wrap text-[#211e23]">{value}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </section>
  );
}
