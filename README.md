# TCLG — Event & Sport Management (Frontend)

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 implementation of the **TCLG New December 2026** Figma design.

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Pages

| Route | Figma frame |
| --- | --- |
| `/` | Homepage |
| `/about` | About-Us |
| `/events` | Our-Events |
| `/contact` | Contact |
| `/services/corporate-events` | Corporate-Events |
| `/services/mice-travel` | Service-MICE-Travel |
| `/services/luxury-travel` | Luxury travel (unnamed frame) |
| `/services/sports` | TCLG Sport Company Profile |
| `/services/destination-wedding` | Service-Destination-Wedding |
| `/services/concerts-signature-events` | Service-Concert-&-Signature-Event |

## Structure

```
public/            images (WebP, optimized from Figma), icons, fonts, videos
src/
  app/
    (main)/        pages that share Navbar + Footer (layout.tsx)
    api/contact/   contact form route handler (validates with zod; stub for CRM/email)
    layout.tsx     root layout, fonts, metadata
    loading.tsx · error.tsx · not-found.tsx · globals.css (design tokens)
  components/
    ui/            primitives (Button, SectionHeading, ArrowButton)
    common/        reusable blocks (PageHero, ContactSection, Carousel, StackedImage, DarkPanel, …)
    layout/        Navbar (with mega menu + mobile menu), Footer
    sections/      page-specific sections (home, about, events, contact, services)
  config/          site info, fonts
  constants/       routes, navigation, page content data
  hooks/           useCarousel
  lib/             utils (cn)
  schemas/         zod schemas
  services/        api client + contact service
  types/           shared content types
```

Design tokens (brand green `#63ab45`, Marcellus / DM Sans / Figtree, etc.) live in `src/app/globals.css` under `@theme`.

## Admin panel

| Route | What it is |
| --- | --- |
| `/admin/login` | Admin sign-in page |
| `/admin` | Dashboard, shown only to signed-in admins (otherwise redirects to login) |
| `/admin/pages` | CMS pages: status, last modified, Edit, View live, create custom pages |
| `/admin/pages/[id]/edit` | Visual page editor (full screen) |
| `/admin/media` | Media library (uploads stored by the backend) |

The admin panel and CMS talk to the TCLG API (repo `TCLG_BE`), deployed at `https://api.tclgindia.com/api/v1` — the default. To work against a local backend instead, set `NEXT_PUBLIC_BACKEND_URL=http://localhost:5000/api/v1` and run both apps:

```bash
cd D:\TGLG_BE && npm run dev     # API on :5000
cd D:\TGLG\frontend && npm run dev   # site on :3000
```

The session lives in httpOnly cookies set by the API (`SameSite=Strict` in production, so the deployed site must be served from a `tclgindia.com` domain, and that origin must be listed in the API's `CORS_ORIGIN`). Requests use `credentials: "include"`, and a 401 triggers one silent token refresh.

Code locations:
- `src/services/auth.service.ts`: API calls
- `src/context/AuthContext.tsx`: session state
- `src/features/auth/`: login form, route guard, header, overview

## Visual CMS

Every public page is a CMS document (open-source `@puckeditor/core`, no Puck Cloud or AI plugins).
Until a page is published, the site renders its **built-in content** through the same blocks the
editor uses, so editing starts from exactly what visitors see.

- **Sections**: each existing site section takes a `content` prop with exported defaults
  (e.g. `homeHeroContent`). They are registered in `src/components/cms/sections/` and placed as
  "Website section" blocks. Built-in pages are listed in `src/components/cms/defaults/`.
- **Blocks**: layout (Section, Grid, Flex, Card, Spacer, Divider) and content (Heading, Paragraph,
  Rich text, List, Image, Icon, Button) in `src/components/cms/blocks/`. New composite sections:
  call to action, FAQ, testimonials, intro text, contact form + details.
- **Editor**: select any block or element inside a section, inline-edit text, drag to reorder,
  resize with the mouse, per-breakpoint styles (desktop/tablet/mobile), undo/redo, preview,
  save draft, discard, publish, unpublish, version history with rollback.
- **Global header/footer**: pages `/_global/header` and `/_global/footer`.
- **Custom pages**: created in `/admin/pages`, served by `src/app/(main)/[...slug]` once published.
- **Media**: uploads are stored as `media:<id>` and served via `/cms-media/[id]`.
- **Icons**: names in `src/lib/cms/icons.ts` must match `ICON_NAMES` in the backend's
  `src/validators/cmsValues.schema.js`.

Published content is cached for 5 seconds (`CMS_REVALIDATE_SECONDS`), but a cached page serves its old
copy to the first visitor after that window, and a CDN may hold it longer. To make publishes show up
**immediately**, set the same `REVALIDATE_SECRET` here and in the API's environment, and give the API
`FRONTEND_REVALIDATE_URL=https://<site>/api/cms/revalidate`. After a publish, unpublish, rollback or
delete the API calls that endpoint, which drops the cached page (`src/app/api/cms/revalidate/route.ts`). `CMS_API_URL` lets the
Next.js server reach the API on a different address than the browser.

Checks:

```bash
npm run typecheck
npm run lint
npm run check:cms    # every built-in page and section default passes the backend validator
```
