/** Reusable website sections (heroes, split blocks, card rows, contact…) as CMS sections. */
import { ContactSection, contactSectionContent } from '@/components/common/ContactSection';
import { DarkPanel } from '@/components/common/DarkPanel';
import { EventGrid } from '@/components/common/EventCard';
import { FeatureList, SplitSection } from '@/components/common/FeatureList';
import { ImageCarouselRow } from '@/components/common/ImageCarouselRow';
import { ImageTitleGrid } from '@/components/common/ImageTitleGrid';
import { InfoCardRow } from '@/components/common/InfoCardRow';
import { PageHero } from '@/components/common/PageHero';
import { PhotoCardCarousel } from '@/components/common/PhotoCardCarousel';
import { StackedImage } from '@/components/common/StackedImage';
import { TallImageCards } from '@/components/common/TallImageCards';
import { TeamGrid, teamGridContent, type TeamGridContent } from '@/components/common/TeamGrid';
import { VideoShowcase } from '@/components/common/VideoShowcase';
import { BusinessHeadAudio } from '@/components/sections/about/BusinessHeadAudio';
import { EventGallery } from '@/components/sections/events/EventGallery';
import { eventGalleryContent } from '@/content/events/gallery.content';
import {
  ContactPanel,
  contactPanelContent,
  CtaBanner,
  ctaBannerContent,
  FaqSection,
  faqContent,
  IntroText,
  introTextContent,
  Testimonials,
  testimonialsContent,
} from '@/components/sections/shared/ContentSections';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CONCERT, LUXURY, MICE, SPORT } from '@/constants/content/services';
import { UPCOMING_EVENTS } from '@/constants/content/shared';
import { ROUTES } from '@/constants/routes';
import type { MediaCard, SportingEvent } from '@/types/content';
import { defineSection } from './define';

/* ------------------------------------------------------------------ shapes */

const image = (src: string, alt = '') => ({ src, alt });

/** Cards always carry every field, so editors see the same inputs on each one. */
export const cards = (items: readonly MediaCard[]) =>
  items.map(({ title, description, image: picture }) => ({
    title,
    description: description ?? '',
    image: { ...picture },
  }));

export const features = (items: readonly { title: string; description?: string; active?: boolean }[]) =>
  items.map(({ title, description, active }) => ({
    title,
    description: description ?? '',
    highlight: Boolean(active),
  }));

const SHADES = { dark: 'bg-black/40', plum: 'bg-[#2a0a2a]/45', light: 'bg-black/20' } as const;
const FOCUS = { center: 'center', top: 'center 30%', bottom: 'center 75%' } as const;

export const pageHeroContent = {
  title: 'Passion. Innovation. Leadership.',
  image: image('/images/heroes/sport.webp'),
  shade: 'dark' as keyof typeof SHADES,
  focus: 'center' as keyof typeof FOCUS,
  /** The "Voice from Business Head" player above the title. */
  showAudio: false,
};

export const splitContent = {
  title: 'Concert and Exhibition Services',
  lead: '',
  paragraphs: [] as string[],
  listLabel: '',
  features: features(CONCERT.services),
  cta: { label: 'Contact Us Now!', href: ROUTES.contact as string },
  image: image('/images/concert/services.webp', 'Event planners discussing a concept'),
  backImage: image('/images/concert/services-back.webp', ''),
  showBackImage: true,
  /** List items in the plain sans type used on the MICE page. */
  plainList: false,
  imageSide: 'left' as 'left' | 'right',
};

export const cardRowContent = { title: 'Corporate Services', cards: cards(MICE.corporateServices) };
export const imageGridContent = { title: 'Featured Destinations', items: cards(LUXURY.destinations), showPin: false };
export const imageCarouselContent = { title: 'Our International MICE Destinations', items: cards(MICE.destinations) };

export const infoCardsContent = {
  title: 'Trending Sport packages',
  cards: SPORT.packages.map((p) => ({
    title: p.title,
    description: '',
    image: { ...p.image },
    details: [p.league, p.dates],
    footer: p.destination,
  })),
};

export const infoCards = (items: readonly MediaCard[]) =>
  cards(items).map((card) => ({ ...card, details: [] as string[], footer: '' }));

export const darkPanelContent = {
  title: 'MICE Trips',
  subtitle: 'CORPORATE TOUR AND LEISURE TRAVELS',
  bullets: [...MICE.trips],
  image: image('/images/mice/trips.webp', 'Museum of the Future in Dubai at night'),
  cta: { label: 'Explore Now', href: ROUTES.contact as string },
};

const events = (items: readonly SportingEvent[]) =>
  items.map(({ title, date, image: picture, comingSoon }) => ({
    title,
    date,
    image: { ...picture },
    comingSoon: Boolean(comingSoon),
  }));

export const eventGridContent = { title: 'Upcoming Global Sporting Events', events: events(UPCOMING_EVENTS) };

/** Shipped with the site; also played by published pages that have no video of their own. */
const DEFAULT_VIDEO = '/videos/tclg-event-management.mp4';

export const videoContent = {
  title: 'TCLG Event Management',
  description:
    'Creating exceptional experiences through innovative event planning, seamless execution, and creative solutions that turn every occasion into a memorable event.',
  poster: '/images/home/video-bg.webp',
  /** An https:// link to an .mp4 file, or a file under /videos/. */
  videoUrl: process.env.NEXT_PUBLIC_SHOWREEL_URL ?? DEFAULT_VIDEO,
};

/** Only direct video files on https or the site's own /videos folder can play. */
const safeVideo = (url: string) =>
  /^https:\/\/[^\s"'<>]+$/i.test(url) || /^\/videos\/[\w./-]+$/.test(url) ? url : undefined;

/* ------------------------------------------------------------------ sections */

export const sharedSections = {
  'shared.pageHero': defineSection('Page hero', pageHeroContent, (c) => (
    <PageHero
      title={c.title}
      image={c.image.src}
      imageAlt={c.image.alt}
      overlay={SHADES[c.shade] ?? SHADES.dark}
      objectPosition={FOCUS[c.focus] ?? 'center'}
      above={c.showAudio ? <BusinessHeadAudio /> : undefined}
    />
  )),

  'shared.introText': defineSection('Intro text', introTextContent, (c) => <IntroText content={c} />),

  'shared.split': defineSection('Image + text', splitContent, (c) => (
    <SplitSection
      reverse={c.imageSide === 'right'}
      visual={
        <StackedImage
          src={c.image.src}
          alt={c.image.alt}
          backSrc={c.showBackImage ? c.backImage.src : undefined}
          side={c.imageSide}
        />
      }
    >
      <h2 className="heading-lg text-plum">{c.title}</h2>
      {c.lead && <p className="text-xl font-semibold text-plum md:text-2xl">{c.lead}</p>}
      {c.paragraphs.map((p, i) => (
        <p key={i} className="text-lg text-[#211e23]">
          {p}
        </p>
      ))}
      {c.listLabel && <p className="text-lg font-semibold text-plum uppercase">{c.listLabel}</p>}
      {c.features.length > 0 && (
        <FeatureList
          items={c.features.map((f) => ({ title: f.title, description: f.description || undefined, active: f.highlight }))}
          className={c.listLabel || c.lead ? 'border-t-0' : undefined}
          plain={c.plainList}
        />
      )}
      {c.cta.label && (
        <ButtonLink href={c.cta.href || '#'} size="sm" className="mt-3 self-start">
          {c.cta.label}
        </ButtonLink>
      )}
    </SplitSection>
  )),

  'shared.tallCards': defineSection('Tall image cards', cardRowContent, (c) => (
    <TallImageCards title={c.title} cards={c.cards} />
  )),

  'shared.photoCarousel': defineSection('Photo card carousel', { title: 'Signature Events', cards: cards(CONCERT.signature) }, (c) => (
    <PhotoCardCarousel title={c.title} cards={c.cards} />
  )),

  'shared.imageGrid': defineSection('Image title grid', imageGridContent, (c) => (
    <ImageTitleGrid title={c.title} items={c.items} showPin={c.showPin} />
  )),

  'shared.imageCarousel': defineSection('Image carousel row', imageCarouselContent, (c) => (
    <ImageCarouselRow title={c.title} items={c.items} />
  )),

  'shared.infoCards': defineSection('Info cards', infoCardsContent, (c) => (
    <InfoCardRow
      title={c.title}
      cards={c.cards.map((card) => ({
        title: card.title,
        description: card.description || undefined,
        image: card.image,
        meta: card.details.filter(Boolean),
        footer: card.footer || undefined,
      }))}
    />
  )),

  'shared.darkPanel': defineSection('Dark panel', darkPanelContent, (c) => (
    <DarkPanel
      title={c.title}
      subtitle={c.subtitle || undefined}
      bullets={c.bullets}
      image={c.image}
      cta={c.cta.label ? { label: c.cta.label, href: c.cta.href || '#' } : undefined}
    />
  )),

  'shared.eventGrid': defineSection('Event grid', eventGridContent, (c) => (
    <section className="container-wide py-12 md:py-16">
      <h2 className="heading-lg mb-10 text-center text-ink">{c.title}</h2>
      <EventGrid events={c.events} />
    </section>
  )),

  'shared.video': defineSection('Video showcase', videoContent, (c) => (
    <section className="container-wide py-12 md:py-20">
      <SectionHeading title={c.title} description={c.description || undefined} className="mb-10 md:mb-[50px]" />
      <VideoShowcase poster={c.poster} videoSrc={safeVideo(c.videoUrl || DEFAULT_VIDEO)} />
    </section>
  )),

  'shared.team': defineSection('Team grid', teamGridContent as TeamGridContent, (c) => <TeamGrid content={c} />),
  'shared.contact': defineSection('Contact block', contactSectionContent, (c) => <ContactSection content={c} />),
  'shared.gallery': defineSection('Event gallery', eventGalleryContent, (c) => <EventGallery content={c} />),
  'shared.cta': defineSection('Call to action', ctaBannerContent, (c) => <CtaBanner content={c} />),
  'shared.faq': defineSection('FAQ', faqContent, (c) => <FaqSection content={c} />),
  'shared.testimonials': defineSection('Testimonials', testimonialsContent, (c) => <Testimonials content={c} />),
  'contact.panel': defineSection('Contact form + details', contactPanelContent, (c) => <ContactPanel content={c} />),
};
