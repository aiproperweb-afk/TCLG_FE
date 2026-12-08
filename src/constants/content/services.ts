import type { MediaCard, PackageCard } from "@/types/content";

const img = (src: string, alt: string) => ({ src, alt });

/* ---------------------------- MICE Travel ---------------------------- */
export const MICE = {
  destinations: [
    { title: "Bangkok", image: img("/images/mice/bangkok.webp", "Wat Arun temple at sunset, Bangkok") },
    { title: "Pattaya", image: img("/images/mice/pattaya.webp", "Pattaya beach and skyline") },
    { title: "Phuket", image: img("/images/mice/phuket.webp", "Long-tail boats in a lagoon, Phuket") },
    { title: "Singapore", image: img("/images/destinations/singapore.webp", "Marina Bay, Singapore") },
    { title: "Dubai", image: img("/images/destinations/dubai.webp", "Atlantis The Palm, Dubai") },
  ] satisfies MediaCard[],
  explore: [
    { title: "Entire Solution for MICE Corporate Group" },
    { title: "Land Package for MICE Group all over India and abroad" },
    { title: "Air Tickets for the group" },
    { title: "Grand Corporate Event (Specialist for ADC Events globally)" },
    { title: "Entire Travel & Leisure for MICE group" },
  ],
  corporateServices: [
    {
      title: "Mice Travel",
      description: "Experience spaces designed to provide moments of solace.",
      image: img("/images/mice/svc-mice.webp", "Businessman on a flight using his phone"),
    },
    {
      title: "Host Business Meeting",
      description: "Step into homes that enhance everyday experiences.",
      image: img("/images/mice/svc-meeting.webp", "Business travellers in an airport lounge"),
    },
    {
      title: "Visas and Transfer",
      description: "More than just a residence, our listings promise a lifestyle.",
      image: img("/images/mice/svc-visas.webp", "Aircraft on the runway at dusk"),
    },
  ] satisfies MediaCard[],
  trips: [
    "TCLG is specialized in MICE tourism management and has a specialist travel desk to curate the entire process.",
    "TCLG has top professionals for hospitality management to take care of transfers & transportation, hotel accommodations, food & restaurant services, excursions & side tours and other activities",
    "TCLG has a tie up with 100+ DMCs across the globe. We have an aim to offer full range logistic services in various destinations.",
  ],
};

/* ---------------------------- Luxury Travel ---------------------------- */
export const LUXURY = {
  destinations: [
    { title: "Sri Lanka", image: img("/images/luxury/sri-lanka.webp", "Sigiriya rock, Sri Lanka") },
    { title: "Thailand", image: img("/images/luxury/thailand.webp", "Pagoda with mountain view") },
    { title: "Singapore", image: img("/images/luxury/singapore.webp", "Gardens by the Bay, Singapore") },
    { title: "Dubai", image: img("/images/luxury/dubai.webp", "Old town wind tower, Dubai") },
    { title: "Australia", image: img("/images/luxury/australia.webp", "Canal and domed basilica") },
    { title: "London", image: img("/images/luxury/london.webp", "Tower Bridge, London") },
  ] satisfies MediaCard[],
  services: [
    { title: "Hotel Accommodation" },
    { title: "Flights and Charters" },
    { title: "Visas and Transfers" },
    { title: "Destination Experiences" },
  ],
  serviceCards: [
    {
      title: "Hotel Accommodation",
      description: "Experience spaces designed to provide moments of solace.",
      image: img("/images/luxury/services.webp", "Luxury hotel bedroom"),
    },
    {
      title: "Flights and Charters",
      description: "Step into homes that enhance everyday experiences.",
      image: img("/images/luxury/svc-flights.webp", "Private jet taking off"),
    },
    {
      title: "Visas and Transfers",
      description: "More than just a residence, our listings promise a lifestyle.",
      image: img("/images/luxury/svc-visas.webp", "Passport with visa stamps"),
    },
  ] satisfies MediaCard[],
  hotelBrands: [
    {
      title: "JW Marriott",
      description:
        "Luxury without limits — Find stays that stay with you. Explore our entire world of hotel brands and experiences. See how rewarding the world really Is.",
      image: img("/images/luxury/jw-marriott.webp", "JW Marriott hotel suite"),
    },
    {
      title: "Mandarin Oriental",
      description: "This brand is a well-known luxury hotel group with a strong presence in Asia.",
      image: img("/images/luxury/mandarin.webp", "Mandarin Oriental tower"),
    },
    {
      title: "Shangri-La",
      description:
        "An iconic Asian brand with many locations throughout the continent, including the Island Shangri-la, Hong Kong.",
      image: img("/images/luxury/shangri-la.webp", "Shangri-La hotel entrance at night"),
    },
    {
      title: "St. Regis",
      description:
        "A luxury brand within the Marriott portfolio, similar to JW Marriott, with properties like The St. Regis Maldives Vommuli Resort.",
      image: img("/images/luxury/st-regis.webp", "St. Regis hotel garden terrace"),
    },
  ] satisfies MediaCard[],
};

/* ---------------------------- Destination Wedding ---------------------------- */
export const WEDDING = {
  destinations: [
    { title: "Brahmapur, Odisha", image: img("/images/wedding/dest-1.webp", "Floral wedding stage") },
    { title: "Mayfair, Gopalpur", image: img("/images/wedding/dest-2.webp", "Couple in front of a colourful mandala backdrop") },
    { title: "Brahmapur, Odisha", image: img("/images/wedding/dest-3.webp", "Wedding venue with hanging lights") },
    { title: "Mayfair, Gopalpur", image: img("/images/wedding/dest-4.webp", "Blue plate and marigold decor wall") },
    { title: "Brahmapur, Odisha", image: img("/images/wedding/dest-5.webp", "Floral arch on a lit stage") },
    { title: "Mayfair, Gopalpur", image: img("/images/wedding/dest-6.webp", "Mehendi stage with red drapes") },
  ] satisfies MediaCard[],
  production: [
    {
      title: "Stage & Set Production",
      description: "Custom wedding stages, mandaps, backdrops, and immersive thematic décor.",
      image: img("/images/wedding/prod-1.webp", "Floral stage backdrop"),
    },
    {
      title: "Lighting & Technical Setup",
      description: "Ambient lighting, spotlighting, LED setups, and complete technical execution.",
      image: img("/images/wedding/prod-2.webp", "Hanging lanterns with flowers"),
    },
    {
      title: "Sound & AV Production",
      description: "High-quality audio systems, screens, projectors, and entertainment support.",
      image: img("/images/wedding/prod-3.webp", "Audio mixing console"),
    },
    {
      title: "Photography & Videography",
      description: "Professional cinematic coverage, pre-wedding shoots, and live wedding edits.",
      image: img("/images/wedding/prod-4.webp", "Photographer at a wedding"),
    },
  ] satisfies MediaCard[],
  eventsCovered: [
    {
      title: "Engagement & Pre-Wedding Events",
      description: "Sangeet, cocktail nights, haldi, mehendi, & theme-based functions.",
      active: true,
    },
    { title: "Corporate Events" },
    { title: "Social Events" },
    { title: "Full Event Logistics" },
    { title: "On-Ground Event Execution" },
  ],
  decor: [
    { title: "Rustic Lantern Garden", description: "Warm lights and florals", image: img("/images/wedding/decor-1.webp", "Lanterns hanging in a garden") },
    { title: "Ivory Drape Canopy", description: "Elegant fabric ceilings", image: img("/images/wedding/decor-2.webp", "White floral canopy") },
    { title: "Pastel Floral Pillars", description: "Soft spring palettes", image: img("/images/wedding/decor-3.webp", "Pastel floral column") },
    { title: "Blush Rose Arch", description: "Romantic ceremony frames", image: img("/images/wedding/decor-4.webp", "Pink rose arch") },
  ] satisfies MediaCard[],
};

/* ---------------------------- Concerts & Signature Events ---------------------------- */
export const CONCERT = {
  services: [
    {
      title: "Event Planning & Concept Development",
      description:
        "Enjoy premium stays at handpicked hotels and resorts, offering exceptional comfort, personalized service, and world-class amenities.",
      active: true,
    },
    { title: "Venue Selection & Booking" },
    { title: "Stage, Set & Exhibition Booth Design" },
    { title: "Artist & Performer Management" },
  ],
  signature: [
    { title: "Stage & Set Design", description: "Custom stages, backdrops, and immersive thematic décor.", image: img("/images/concert/sig-1.webp", "Illuminated stage set") },
    { title: "Lighting Design", description: "Ambient lighting, spotlighting, LED setups, and complete technical execution.", image: img("/images/concert/sig-2.webp", "Hanging lanterns") },
    { title: "Sound & AV", description: "High-quality audio systems, screens, projectors, and entertainment support.", image: img("/images/concert/sig-3.webp", "Audio console") },
    { title: "Media Coverage", description: "Professional cinematic coverage and live event edits.", image: img("/images/concert/sig-4.webp", "Photographer covering an event") },
  ] satisfies MediaCard[],
  venues: [
    { title: "Venue name goes here", description: "Address goes here", image: img("/images/concert/venue-1.webp", "Concert hall seating") },
    { title: "Venue name goes here", description: "Address goes here", image: img("/images/concert/venue-2.webp", "Orchestra in an auditorium") },
    { title: "Venue name goes here", description: "Address goes here", image: img("/images/concert/venue-3.webp", "Art gallery") },
    { title: "Venue name goes here", description: "Address goes here", image: img("/images/concert/venue-4.webp", "Glass atrium") },
    { title: "Venue name goes here", description: "Address goes here", image: img("/images/concert/venue-5.webp", "Museum hall") },
    { title: "Venue name goes here", description: "Address goes here", image: img("/images/concert/venue-6.webp", "Exhibition gallery") },
  ] satisfies MediaCard[],
};

/* ---------------------------- Sports ---------------------------- */
export const SPORT = {
  packages: [1, 2, 3, 4].map(
    (n): PackageCard => ({
      title: "Package title here",
      league: "Sports/League/Tournament name",
      dates: "4 Dec - 7 Dec ’25",
      destination: "Destination name",
      image: img(`/images/sport/pkg-${n}.webp`, "Sport hospitality package"),
    }),
  ),
  network: "UAE, Singapore, Kuala Lumpur, Hong Kong, Bangkok, Jakarta, Beijing, London, Johannesburg & Buenos Aires",
};
