export const ROUTES = {
  home: "/",
  about: "/about",
  events: "/events",
  contact: "/contact",
  admin: {
    login: "/admin/login",
    dashboard: "/admin",
    pages: "/admin/pages",
    media: "/admin/media",
    editPage: (id: string) => `/admin/pages/${id}/edit`,
  },
  services: {
    corporateEvents: "/services/corporate-events",
    miceTravel: "/services/mice-travel",
    luxuryTravel: "/services/luxury-travel",
    sports: "/services/sports",
    destinationWedding: "/services/destination-wedding",
    concerts: "/services/concerts-signature-events",
  },
} as const;
