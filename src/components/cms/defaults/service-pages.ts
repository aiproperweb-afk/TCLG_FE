/** Built-in content of the six service pages. */
import { contactSectionContent } from '@/components/common/ContactSection';
import { teamGridContent } from '@/components/common/TeamGrid';
import {
  businessModelContent,
  corporateAboutContent,
  keyObjectivesContent,
  whyUsContent,
} from '@/components/sections/services/CorporateSections';
import {
  connectingSportContent,
  footballBusinessContent,
  keynoteContent,
  missionVisionContent,
} from '@/components/sections/services/SportSections';
import { CONCERT, LUXURY, MICE, WEDDING } from '@/constants/content/services';
import { ROUTES } from '@/constants/routes';
import {
  cards,
  darkPanelContent,
  eventGridContent,
  features,
  infoCards,
  infoCardsContent,
  pageHeroContent,
  splitContent,
} from '../sections/shared-sections';
import type { PageSections } from './types';

const hero = (title: string, src: string, extra: Partial<typeof pageHeroContent> = {}) =>
  ['shared.pageHero', { ...pageHeroContent, title, image: { src, alt: '' }, ...extra }] as [string, object];

const plainContact = ['shared.contact', { ...contactSectionContent, appearance: 'plain' }] as [string, object];
const noCta = { label: '', href: ROUTES.contact as string };

export const servicePages: Record<string, PageSections> = {
  '/services/corporate-events': () => [
    hero('Where Corporate Vision Meets Flawless Execution', '/images/heroes/corporate.webp', { focus: 'top' }),
    ['corporate.about', corporateAboutContent],
    ['corporate.objectives', keyObjectivesContent],
    ['shared.team', { ...teamGridContent, title: 'Key Team', eyebrow: 'One team, several magic hands' }],
    ['corporate.whyUs', whyUsContent],
    ['corporate.businessModel', businessModelContent],
    [
      'shared.darkPanel',
      {
        title: 'Corporate Events',
        subtitle: 'An effective way of acknowledgement and appreciation',
        bullets: [
          'TCLG exhibits impactful showcasing of brands, motivating stuffs and other customized presentations and thus, creating a successful corporate event.',
          'TCLG as an organization provides need based services and is committed to be associated closely with the client to organize an event that stands out & delivers result.',
          'TCLG is known for bringing up effective professional touch to every event that we organise. From receptions and gala dinners to conferences and press days we have a very unique repertoire of ideas and experiences.',
          'We are the experts in designing & implementing exceptional plans for your corporate events by drawing on our many years of experience.',
        ],
        image: { src: '/images/corporate/events-block.webp', alt: 'Guest speaker addressing a corporate event' },
        cta: noCta,
      },
    ],
    plainContact,
  ],

  '/services/mice-travel': () => [
    hero('Where Business Meets Exceptional Hospitality', '/images/heroes/mice.webp'),
    ['shared.imageCarousel', { title: 'Our International MICE Destinations', items: cards(MICE.destinations) }],
    [
      'shared.split',
      {
        ...splitContent,
        title: 'Explore the World, Connect Beyond Borders.',
        features: features(MICE.explore),
        cta: noCta,
        image: { src: '/images/mice/explore.webp', alt: 'Business traveller on a flight' },
        backImage: { src: '/images/mice/explore-back.webp', alt: '' },
      },
    ],
    ['shared.tallCards', { title: 'Corporate Services', cards: cards(MICE.corporateServices) }],
    ['shared.darkPanel', darkPanelContent],
    plainContact,
  ],

  '/services/luxury-travel': () => [
    hero('Experience Thailand Like Never Before', '/images/heroes/luxury.webp'),
    ['shared.imageGrid', { title: 'Featured Destinations', items: cards(LUXURY.destinations), showPin: false }],
    [
      'shared.split',
      {
        ...splitContent,
        title: 'Luxury Travel Services',
        features: features(LUXURY.services),
        image: { src: '/images/luxury/services.webp', alt: 'Luxury hotel bedroom with city view' },
        backImage: { src: '/images/luxury/services-back.webp', alt: '' },
      },
    ],
    ['shared.tallCards', { title: 'Luxury Travel Services', cards: cards(LUXURY.serviceCards) }],
    ['shared.infoCards', { title: 'Discover World-Class Hotel Brands', cards: infoCards(LUXURY.hotelBrands) }],
    plainContact,
  ],

  '/services/sports': () => [
    hero('Passion. Innovation. Leadership.', '/images/heroes/sport.webp'),
    ['shared.eventGrid', eventGridContent],
    ['sport.missionVision', missionVisionContent],
    ['shared.infoCards', infoCardsContent],
    ['sport.connecting', connectingSportContent],
    ['sport.football', footballBusinessContent],
    ['sport.keynote', keynoteContent],
    ['shared.contact', contactSectionContent],
  ],

  '/services/destination-wedding': () => [
    hero('We have own wedding production in the city of Joy', '/images/heroes/wedding.webp'),
    ['shared.imageGrid', { title: 'Top Destinations of Wedding', items: cards(WEDDING.destinations), showPin: false }],
    [
      'shared.split',
      {
        ...splitContent,
        title: 'About Destination Weddings',
        lead: 'From stunning beaches to exotic international cities, we transform your dream wedding destination into a reality with flawless planning, production, and event execution.',
        paragraphs: [
          'At TCLG, we turn your dream of a perfect destination wedding into a beautifully crafted reality. Our expert team curates breathtaking locations across the world, offering seamless planning, personalized experiences, and exceptional hospitality. From exotic beaches and heritage palaces to modern luxury venues, we ensure every moment reflects your unique love story.',
        ],
        features: [],
        cta: noCta,
        image: { src: '/images/wedding/about.webp', alt: 'Couple at a haldi ceremony surrounded by marigolds' },
        backImage: { src: '/images/wedding/about-back.webp', alt: '' },
      },
    ],
    ['shared.photoCarousel', { title: 'Wedding Production Services', cards: cards(WEDDING.production) }],
    [
      'shared.split',
      {
        ...splitContent,
        title: 'Event Management Services',
        listLabel: 'Events We Cover:',
        features: features(WEDDING.eventsCovered),
        cta: noCta,
        image: { src: '/images/wedding/event-mgmt.webp', alt: 'Smiling couple at a pre-wedding celebration' },
        backImage: { src: '/images/wedding/event-mgmt.webp', alt: '' },
        showBackImage: false,
        imageSide: 'right',
      },
    ],
    ['shared.photoCarousel', { title: 'Decor & Themes', cards: cards(WEDDING.decor) }],
    plainContact,
  ],

  '/services/concerts-signature-events': () => [
    hero('Creating Spectacular Concerts & Signature Events', '/images/heroes/concert.webp', { shade: 'plum' }),
    ['shared.split', { ...splitContent, listLabel: '' }],
    ['shared.photoCarousel', { title: 'Signature Events', cards: cards(CONCERT.signature) }],
    ['shared.imageGrid', { title: 'Top Most Venues of Concerts & Signature Events', items: cards(CONCERT.venues), showPin: true }],
    plainContact,
  ],
};
