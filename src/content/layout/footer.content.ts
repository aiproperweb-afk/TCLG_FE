import { siteConfig } from "@/config/site";
import { FOOTER_LINKS } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";

/** Editable content of the site footer (CMS global section `layout.footer`). */
export const footerContent = {
  tagline: "Turning your moments into memorable experiences",
  cta: { label: "Contact Now", href: ROUTES.contact as string },
  linksTitle: "Quick Links",
  links: FOOTER_LINKS.map(({ label, href }) => ({ label, href: href as string })),
  addressTitle: "Address",
  addresses: [siteConfig.offices.registered.full, siteConfig.offices.corporate.full] as string[],
  contactTitle: "Say Hello",
  email: siteConfig.email as string,
  website: siteConfig.website as string,
  phones: [...siteConfig.phones] as string[],
  disclaimerTitle: "Disclaimer",
  disclaimer: siteConfig.disclaimer as string,
  copyright: `${siteConfig.fullName}© {year}. All rights reserved.`,
};

export type FooterContent = typeof footerContent;
