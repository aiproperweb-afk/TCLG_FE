import { ROUTES } from "@/constants/routes";
import type { MediaCard } from "@/types/content";

export const ACHIEVEMENTS = [
  { value: "15+ Years", label: "of Experience" },
  { value: "450+", label: "Successful Events & Counting" },
  { value: "16+", label: "Countries Served" },
];

/** Hover lists of the core-service cards, keyed by card link (as published on the live site). */
export const CORE_SERVICE_DETAILS: Record<string, string[]> = {
  [ROUTES.services.corporateEvents]: [
    "Complete Event Solution & Management by professional team",
    "A1 Event Production",
    "Artist Management",
  ],
  [ROUTES.services.miceTravel]: [
    "Complete Solution for MICE Corporate Group",
    "Land Package for MICE Group all over India and abroad",
    "Air Tickets for the group",
    "Grand Corporate Event (Specialist for ADC Events globally)",
    "Complete Travel & Leisure Solutions for MICE Groups",
  ],
  [ROUTES.services.sports]: ["Match Package", "Hospitality Box Experience", "Stadium Tour"],
  [ROUTES.services.destinationWedding]: ["Dubai", "Bangkok", "Pattaya", "Phuket"],
  [ROUTES.services.luxuryTravel]: ["Sri Lanka", "Thailand", "Singapore", "Dubai", "Australia", "London"],
  [ROUTES.services.concerts]: ["Pan-India Services"],
  [ROUTES.contact]: ["Cricketers", "Footballers", "Bollywood Stars"],
};

type ServiceTile = MediaCard & { href: string; span: "half" | "third" };

export const CORE_SERVICES: ServiceTile[] = [
  {
    title: "Corporate Events",
    href: ROUTES.services.corporateEvents,
    span: "half",
    image: { src: "/images/services/corporate.webp", alt: "Professionals at a corporate conference" },
  },
  {
    title: "Sports Travel",
    href: ROUTES.services.sports,
    span: "half",
    image: { src: "/images/services/sports.webp", alt: "Fan watching a match at a stadium" },
  },
  {
    title: "MICE Travel",
    href: ROUTES.services.miceTravel,
    span: "third",
    image: { src: "/images/services/mice.webp", alt: "Smiling business traveller in a car" },
  },
  {
    title: "Destination Wedding",
    href: ROUTES.services.destinationWedding,
    span: "third",
    image: { src: "/images/services/wedding.webp", alt: "Couple at an Indian wedding" },
  },
  {
    title: "Luxury Travel",
    href: ROUTES.services.luxuryTravel,
    span: "third",
    image: { src: "/images/services/luxury.webp", alt: "Snow-capped mountains over a lake" },
  },
  {
    title: "Concerts & Exhibitions",
    href: ROUTES.services.concerts,
    span: "half",
    image: { src: "/images/services/concerts.webp", alt: "Crowd at a concert with fireworks" },
  },
  {
    title: "Celebrity Endorsement",
    href: ROUTES.contact,
    span: "half",
    image: { src: "/images/services/endorsement.webp", alt: "Celebrity couple on the red carpet" },
  },
];

export const AMBASSADORS: MediaCard[] = [
  { title: "Sports Star", image: { src: "/images/ambassador/sports-star.webp", alt: "Cricketer playing a shot" } },
  { title: "Bollywood Stars", image: { src: "/images/ambassador/bollywood.webp", alt: "Silhouette of a celebrity" } },
];

export const TOP_DESTINATIONS: MediaCard[] = [
  {
    title: "Sri Lanka",
    description: "Delivering seamless business experiences through expert event management.",
    image: { src: "/images/destinations/sri-lanka.webp", alt: "Sigiriya rock fortress, Sri Lanka" },
  },
  {
    title: "Singapore",
    description: "Creating bold, memorable moments that introduce brands with impact.",
    image: { src: "/images/destinations/singapore.webp", alt: "Marina Bay, Singapore" },
  },
  {
    title: "Dubai",
    description: "Conceptualizes a fashion show always keeping the specifications in mind provided by the client.",
    image: { src: "/images/destinations/dubai.webp", alt: "Atlantis The Palm, Dubai" },
  },
  {
    title: "Thailand",
    description: "Turning dream locations into unforgettable celebrations with flawless planning and style.",
    image: { src: "/images/destinations/thailand.webp", alt: "Long-tail boat among limestone cliffs, Thailand" },
  },
  {
    title: "Bangkok",
    description: "Showcasing innovation and business excellence through curated expos.",
    image: { src: "/images/destinations/bangkok.webp", alt: "Temple at dusk, Bangkok" },
  },
];
