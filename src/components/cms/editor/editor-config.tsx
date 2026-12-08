/** The editor's configuration: the public blocks plus their controls and defaults. */
import type { ComponentConfig, Config } from '@puckeditor/core';
import { publicConfig } from '../public-config';
import { contentBlocks } from './config/content-blocks';
import { layoutBlocks } from './config/layout-blocks';
import { siteSectionBlock } from './config/site-section-block';

const controls: Record<string, Omit<ComponentConfig, 'render'>> = {
  ...layoutBlocks,
  ...contentBlocks,
  SiteSection: siteSectionBlock,
};

export const editorConfig: Config = {
  categories: {
    layout: {
      title: 'Layout',
      components: ['Section', 'Grid', 'Flex', 'Card', 'Spacer', 'Divider'],
    },
    content: {
      title: 'Content',
      components: ['Heading', 'Text', 'RichText', 'List', 'Image', 'Icon', 'Button'],
    },
    website: { title: 'Website sections', components: ['SiteSection'] },
  },
  components: Object.fromEntries(
    Object.entries(publicConfig.components).map(([name, block]) => [
      name,
      { ...block, ...controls[name] },
    ]),
  ),
  root: {
    fields: {
      title: { type: 'text', label: 'Page title (browser tab and search results)' },
      description: { type: 'textarea', label: 'Search description' },
    },
  },
};
