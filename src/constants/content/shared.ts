import type { SportingEvent, TeamMember } from "@/types/content";

export const UPCOMING_EVENTS: SportingEvent[] = [
  {
    title: "India VS Zimbabwe ODI home series",
    date: "January 3 to January 9, 2027",
    image: { src: "/images/events/ind-zim.webp", alt: "India vs Zimbabwe ODI home series poster" },
  },
  {
    title: "IPL 2027",
    date: "10 March to 15 May 2027",
    image: { src: "/images/events/ipl.webp", alt: "IPL 2027 trophy at a stadium" },
  },
  {
    title: "ICC men’s ODI Cricket world cup 2027",
    date: "October 2 to November 21, 2027",
    image: { src: "/images/events/icc-wc.webp", alt: "ICC Men's ODI Cricket World Cup 2027 trophy" },
  },
  {
    title: "Argentina vs Spain",
    date: "October 10, 2027",
    image: { src: "/images/events/arg-spain.webp", alt: "Argentina vs Spain 2027 match poster" },
  },
  {
    title: "Coming Soon",
    date: "Mar 05, 2026",
    comingSoon: true,
    image: { src: "/images/events/coming-soon.webp", alt: "Coming soon matches" },
  },
  {
    title: "Coming Soon",
    date: "Jun 26, 2026",
    comingSoon: true,
    image: { src: "/images/events/coming-soon.webp", alt: "Coming soon matches" },
  },
];

export const CORE_TEAM: TeamMember[] = [
  { name: "Meghdoot Sur", role: "Business Head", image: { src: "/images/team/meghdoot.webp", alt: "Meghdoot Sur" } },
  {
    name: "Rajarshi Chatterjee",
    role: "GM – TCLG Operation & MICE",
    image: { src: "/images/team/rajarshi.webp", alt: "Rajarshi Chatterjee" },
  },
  {
    name: "Somnath Chakrabarty",
    role: "Production Head",
    image: { src: "/images/team/somnath.webp", alt: "Somnath Chakrabarty" },
  },
  { name: "Sujoy Ray", role: "Technical Head", image: { src: "/images/team/sujoy.webp", alt: "Sujoy Ray" } },
];
