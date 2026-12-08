import { ROUTES } from "@/constants/routes";
import type { MediaCard } from "@/types/content";

export const ACHIEVEMENTS = [
  { value: "15+ Years", label: "of Experience" },
  { value: "450+", label: "Successful Events & Counting" },
  { value: "16+", label: "Countries Served" },
];

export const SPORTS_TRAVEL_ITEMS = [
  "Match Tickets",
  "Premium VIP Matchday Hospitality",
  "Pitch side Visits",
  "Playing at Stadiums",
  "Soccer Camps",
  "Stadium Tours",
];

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
