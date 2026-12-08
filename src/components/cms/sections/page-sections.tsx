/** Sections that belong to one page of the site (home, about, corporate, sport) and the global header/footer. */
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import {
  AboutHero,
  aboutHeroContent,
  AboutIntro,
  aboutIntroContent,
  MissionVisionValues,
  missionVisionValuesContent,
  WhyChooseUs,
  whyChooseUsContent,
} from '@/components/sections/about/AboutSections';
import { Achievements, achievementsContent } from '@/components/sections/home/Achievements';
import { BrandAmbassador, brandAmbassadorContent } from '@/components/sections/home/BrandAmbassador';
import { CoreServices, coreServicesContent } from '@/components/sections/home/CoreServices';
import { HomeHero } from '@/components/sections/home/HomeHero';
import { homeHeroContent } from '@/content/home/hero.content';
import { TopDestinations, topDestinationsContent } from '@/components/sections/home/TopDestinations';
import { UpcomingEvents, upcomingEventsContent } from '@/components/sections/home/UpcomingEvents';
import {
  BusinessModel,
  businessModelContent,
  CorporateAbout,
  corporateAboutContent,
  KeyObjectives,
  keyObjectivesContent,
  WhyUs,
  whyUsContent,
} from '@/components/sections/services/CorporateSections';
import {
  ConnectingSport,
  connectingSportContent,
  FootballBusiness,
  footballBusinessContent,
  Keynote,
  keynoteContent,
  MissionVision,
  missionVisionContent,
} from '@/components/sections/services/SportSections';
import { footerContent } from '@/content/layout/footer.content';
import { headerContent } from '@/content/layout/header.content';
import { defineSection } from './define';

export const pageSections = {
  'home.hero': defineSection('Home hero', homeHeroContent, (c) => <HomeHero content={c} />),
  'home.achievements': defineSection('Achievements', achievementsContent, (c) => <Achievements content={c} />),
  'home.coreServices': defineSection('Core services', coreServicesContent, (c) => <CoreServices content={c} />),
  'home.upcomingEvents': defineSection('Upcoming events', upcomingEventsContent, (c) => <UpcomingEvents content={c} />),
  'home.brandAmbassador': defineSection('Brand ambassador', brandAmbassadorContent, (c) => <BrandAmbassador content={c} />),
  'home.topDestinations': defineSection('Top destinations', topDestinationsContent, (c) => <TopDestinations content={c} />),

  'about.hero': defineSection('About hero', aboutHeroContent, (c) => <AboutHero content={c} />),
  'about.intro': defineSection('About intro', aboutIntroContent, (c) => <AboutIntro content={c} />),
  'about.whyChooseUs': defineSection('Why choose us', whyChooseUsContent, (c) => <WhyChooseUs content={c} />),
  'about.missionVisionValues': defineSection('Mission, vision & values', missionVisionValuesContent, (c) => (
    <MissionVisionValues content={c} />
  )),

  'corporate.about': defineSection('Corporate: about', corporateAboutContent, (c) => <CorporateAbout content={c} />),
  'corporate.objectives': defineSection('Corporate: key objectives', keyObjectivesContent, (c) => <KeyObjectives content={c} />),
  'corporate.whyUs': defineSection('Corporate: why us', whyUsContent, (c) => <WhyUs content={c} />),
  'corporate.businessModel': defineSection('Corporate: business model', businessModelContent, (c) => <BusinessModel content={c} />),

  'sport.missionVision': defineSection('Sport: mission & vision', missionVisionContent, (c) => <MissionVision content={c} />),
  'sport.connecting': defineSection('Sport: connecting sport', connectingSportContent, (c) => <ConnectingSport content={c} />),
  'sport.football': defineSection('Sport: football business', footballBusinessContent, (c) => <FootballBusiness content={c} />),
  'sport.keynote': defineSection('Sport: keynote', keynoteContent, (c) => <Keynote content={c} />),

  'layout.header': defineSection('Site header', headerContent, (c) => <Navbar content={c} />),
  'layout.footer': defineSection('Site footer', footerContent, (c) => <Footer content={c} />),
};
