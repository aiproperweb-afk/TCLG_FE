import { siteConfig } from "@/config/site";
import { SERVICE_LINKS } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";

/** Editable content of the site header (CMS global section `layout.header`). */
export const headerContent = {
  logo: { src: "/images/brand/logo.webp", alt: `${siteConfig.name} — ${siteConfig.tagline}` },
  /** The first link sits before the Services menu, the rest after it. */
  links: [
    { label: "Home", href: ROUTES.home as string },
    { label: "Our Events", href: ROUTES.events as string },
    { label: "Contact", href: ROUTES.contact as string },
  ],
  servicesLabel: "Services",
  services: SERVICE_LINKS.map(({ title, description, href, icon }) => ({ title, description, href, icon })),
  menuImage: { src: "/images/heroes/sport.webp", alt: "Stadium at night" },
  menuCta: { label: "Contact Us", href: ROUTES.contact as string },
  inquiry: { label: "To More Inquiry", phone: siteConfig.inquiryPhone as string },
};

export type HeaderContent = typeof headerContent;
