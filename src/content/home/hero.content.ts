/** Editable content of the home hero slider (kept out of the client component so the server can read it). */
const slide = {
  background: { src: "/images/home/hero-bg.webp", alt: "India and Zimbabwe flags waved by fans in a packed stadium" },
  badge: {
    src: "/images/home/hero-cards.webp",
    alt: "Match venues: Eden Gardens, Kolkata on 3rd Jan 2027 and Wankhede Stadium, Mumbai on 9th Jan 2027",
  },
  eyebrow: "ODI Series",
  title: "India Vs Zimbabwe ODI Match",
  subtitle: "Hospitality Tickets Available With Us",
};

export const homeHeroContent = {
  slides: [{ ...slide }, { ...slide }, { ...slide }],
};

export type HomeHeroContent = typeof homeHeroContent;
export type HomeHeroSlide = HomeHeroContent["slides"][number];
