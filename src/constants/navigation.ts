import { ROUTES } from "./routes";

export type ServiceLink = {
  title: string;
  description: string;
  href: string;
  /** Name from the CMS icon set (src/lib/cms/icons.ts). */
  icon: string;
};

/** Services shown in the navbar mega menu (Figma: "Mega Menu"). */
export const SERVICE_LINKS: ServiceLink[] = [
  {
    title: "Corporate Events",
    description: "Professional event planning and seamless execution for business gatherings.",
    href: ROUTES.services.corporateEvents,
    icon: "Plane",
  },
  {
    title: "TCLG Sport Company Profile",
    description: "Experience sports like never before",
    href: ROUTES.services.sports,
    icon: "Footprints",
  },
  {
    title: "MICE Travel",
    description: "End-to-end management of meetings, incentives, conferences, and exhibitions.",
    href: ROUTES.services.miceTravel,
    icon: "Briefcase",
  },
  {
    title: "Destination Wedding",
    description: "Dream weddings at handpicked venues with flawless planning and production.",
    href: ROUTES.services.destinationWedding,
    icon: "MapPin",
  },
  {
    title: "Luxury Travel",
    description: "Curated premium travel experiences with exceptional comfort and service.",
    href: ROUTES.services.luxuryTravel,
    icon: "Luggage",
  },
  {
    title: "Concert and Signature Event",
    description: "Complete logistics and coordination for large-scale shows and expos.",
    href: ROUTES.services.concerts,
    icon: "ThumbsUp",
  },
];

export const MAIN_NAV = [
  { label: "Home", href: ROUTES.home },
  { label: "Services", href: "#", children: SERVICE_LINKS },
  { label: "Our Events", href: ROUTES.events },
  { label: "Contact", href: ROUTES.contact },
] as const;

export const FOOTER_LINKS = [
  { label: "Home", href: ROUTES.home },
  { label: "About", href: ROUTES.about },
  { label: "Our Events", href: ROUTES.events },
  { label: "Contact", href: ROUTES.contact },
] as const;

/** Options for the "Service" dropdown in contact forms. */
export const SERVICE_OPTIONS = [
  "Corporate Events",
  "MICE Travel",
  "Luxury Travel",
  "Sports Travel & Hospitality",
  "Destination Wedding",
  "Concerts & Signature Events",
  "Celebrity Endorsement",
] as const;
