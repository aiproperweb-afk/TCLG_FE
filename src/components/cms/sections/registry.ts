/** Every existing website section the CMS can place, keyed by the id stored in pages. */
import type { SectionDefinition } from './define';
import { pageSections } from './page-sections';
import { sharedSections } from './shared-sections';

export const SECTIONS: Record<string, SectionDefinition> = {
  ...sharedSections,
  ...pageSections,
};

/** Global header/footer sections only belong on their own global pages. */
export const GLOBAL_SECTIONS = new Set(['layout.header', 'layout.footer']);

export const findSection = (key: string): SectionDefinition | undefined =>
  Object.hasOwn(SECTIONS, key) ? SECTIONS[key] : undefined;
