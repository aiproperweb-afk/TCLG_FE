/**
 * The editable starting point of every built-in page. Opening one in the editor
 * uses this until a draft or published version exists; nothing is saved until the
 * administrator saves.
 */
import { footerContent } from '@/content/layout/footer.content';
import { headerContent } from '@/content/layout/header.content';
import { cloneJson } from '@/lib/cms/content';
import type { CmsDocument } from '@/types/cms.types';
import { mainPages } from './main-pages';
import { servicePages } from './service-pages';
import type { PageSections } from './types';

const pages: Record<string, PageSections> = {
  ...mainPages,
  ...servicePages,
  '/_global/header': () => [['layout.header', headerContent]],
  '/_global/footer': () => [['layout.footer', footerContent]],
};

export const DEFAULT_PAGE_PATHS = Object.keys(pages);

export function buildDefaultDocument(path: string): CmsDocument {
  const sections = Object.hasOwn(pages, path) ? pages[path]() : [];

  return {
    root: { props: {} },
    content: sections.map(([section, content], index) => ({
      type: 'SiteSection',
      props: {
        id: `${section.replace('.', '-')}-${index}`,
        section,
        content: cloneJson(content),
        style: {},
        elements: {},
      },
    })),
    zones: {},
  };
}
