export const siteConfig = {
  name: "TCLG",
  fullName: "TCLG Event & Sport Management",
  tagline: "Events · Sports · Travel",
  description:
    "TCLG is a premier travel, event and sports management company from Eastern India — corporate events, MICE travel, destination weddings, sports hospitality and more.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.tclgindia.com",
  inquiryPhone: "+990-737 621 432",
  phones: ["+91 98755-37688", "+91 98043 48745"],
  email: "info@tclgindia.com",
  website: "www.tclgindia.com",
  offices: {
    registered: {
      label: "Registered Office",
      city: "Kolkata",
      short: "Upohar Condo Ville, Flat No 1602. Tower 07, Kol  700094",
      full: "Kolkata : Upohar Condo Ville, Flat No : 1602. Tower - 07, Kolkata - 700094",
    },
    corporate: {
      label: "Corporate Office",
      city: "Mumbai",
      short: "Mumbai : A-103 Power Hub, Andheri East, Mumbai - 4000 59",
      full: "Mumbai : A-103 Power Hub, Andheri East, Mumbai - 4000 59",
    },
  },
  disclaimer:
    "All services are subject to availability, third-party policies, and regional regulations. Schedules, prices, and event details may change without prior notice. We act as facilitators for travel, event, and sports experiences and are not responsible for unforeseen changes, delays, or external circumstances beyond our control.",
} as const;

export type SiteConfig = typeof siteConfig;
