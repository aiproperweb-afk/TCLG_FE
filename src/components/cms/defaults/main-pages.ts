/** Built-in content of the home, about, events and contact pages. */
import { contactSectionContent } from '@/components/common/ContactSection';
import { teamGridContent } from '@/components/common/TeamGrid';
import {
  aboutHeroContent,
  aboutIntroContent,
  missionVisionValuesContent,
  whyChooseUsContent,
} from '@/components/sections/about/AboutSections';
import { eventGalleryContent } from '@/content/events/gallery.content';
import { achievementsContent } from '@/components/sections/home/Achievements';
import { brandAmbassadorContent } from '@/components/sections/home/BrandAmbassador';
import { coreServicesContent } from '@/components/sections/home/CoreServices';
import { homeHeroContent } from '@/components/sections/home/HomeHero';
import { topDestinationsContent } from '@/components/sections/home/TopDestinations';
import { upcomingEventsContent } from '@/components/sections/home/UpcomingEvents';
import { contactPanelContent, introTextContent } from '@/components/sections/shared/ContentSections';
import { pageHeroContent, videoContent } from '../sections/shared-sections';
import type { PageSections } from './types';

const contactIntro =
  "Have a question or want to work together? We'd love to hear from you. Reach out using the form below or contact us directly.";

export const mainPages: Record<string, PageSections> = {
  '/': () => [
    ['home.hero', homeHeroContent],
    ['home.achievements', achievementsContent],
    ['home.coreServices', coreServicesContent],
    ['home.upcomingEvents', upcomingEventsContent],
    ['home.brandAmbassador', brandAmbassadorContent],
    ['home.topDestinations', topDestinationsContent],
    ['shared.video', videoContent],
    ['shared.contact', contactSectionContent],
  ],
  '/about': () => [
    ['about.hero', aboutHeroContent],
    ['about.intro', aboutIntroContent],
    ['about.whyChooseUs', whyChooseUsContent],
    ['about.missionVisionValues', missionVisionValuesContent],
    ['shared.team', teamGridContent],
    ['shared.contact', contactSectionContent],
  ],
  '/events': () => [
    [
      'shared.pageHero',
      { ...pageHeroContent, title: 'TCLG Event & Sport Management', image: { src: '/images/heroes/events.webp', alt: '' } },
    ],
    ['shared.introText', { ...introTextContent, text: contactIntro }],
    ['shared.gallery', eventGalleryContent],
    ['shared.contact', contactSectionContent],
  ],
  '/contact': () => [
    ['shared.introText', { title: 'Get in Touch', text: contactIntro, pageTitle: true }],
    ['contact.panel', contactPanelContent],
  ],
};
