import type { ComponentConfig } from '@puckeditor/core';
import { ICON_NAMES } from '@/lib/cms/icons';
import { RICH_TEXT_OPTIONS } from '../../public-config';
import { imageSourceField, labelled, linkField, styleField } from './shared-fields';

type Controls = Omit<ComponentConfig, 'render'>;

export const contentBlocks: Record<string, Controls> = {
  Heading: {
    label: 'Heading',
    fields: {
      // Double-click the heading on the canvas to type straight into it.
      text: { type: 'textarea', label: 'Text', contentEditable: true },
      level: {
        type: 'select',
        label: 'Level',
        options: [
          { label: 'H1 – page title', value: '1' },
          { label: 'H2 – section title', value: '2' },
          { label: 'H3', value: '3' },
          { label: 'H4', value: '4' },
        ],
      },
      style: styleField,
    },
    defaultProps: { text: 'New heading', level: '2', style: {} },
  },
  Text: {
    label: 'Paragraph',
    fields: { text: { type: 'textarea', label: 'Text', contentEditable: true }, style: styleField },
    defaultProps: { text: 'Write your text here.', style: {} },
  },
  RichText: {
    label: 'Rich text',
    fields: {
      text: {
        type: 'richtext',
        label: 'Text',
        contentEditable: true,
        options: RICH_TEXT_OPTIONS,
      },
      style: styleField,
    },
    defaultProps: {
      text: '<p>Write <strong>formatted</strong> text here. Select words to make them bold, italic, a link or a list.</p>',
      style: {},
    },
  },
  List: {
    label: 'List',
    fields: {
      items: {
        type: 'array',
        label: 'Items',
        arrayFields: { text: { type: 'text', label: 'Text' } },
        defaultItemProps: { text: 'New item' },
        getItemSummary: (item) => String((item as { text?: string }).text || 'Item'),
      },
      marker: {
        type: 'radio',
        label: 'Marker',
        options: labelled({ bullet: 'Bullets', number: 'Numbers', check: 'Ticks' }),
      },
      style: styleField,
    },
    defaultProps: {
      items: [{ text: 'First point' }, { text: 'Second point' }, { text: 'Third point' }],
      marker: 'check',
      style: {},
    },
  },
  Icon: {
    label: 'Icon',
    fields: {
      name: {
        type: 'select',
        label: 'Icon',
        options: ICON_NAMES.map((name) => ({ label: name, value: name })),
      },
      label: { type: 'text', label: 'Accessible label (leave empty if decorative)' },
      style: styleField,
    },
    defaultProps: { name: 'Sparkles', label: '', style: {} },
  },
  Image: {
    label: 'Image',
    fields: {
      src: imageSourceField,
      alt: { type: 'text', label: 'Image description' },
      href: linkField,
      style: styleField,
    },
    defaultProps: { src: '', alt: '', href: '', style: {} },
  },
  Button: {
    label: 'Button / link',
    fields: {
      label: { type: 'text', label: 'Label', contentEditable: true },
      href: linkField,
      variant: {
        type: 'select',
        label: 'Look',
        options: labelled({
          primary: 'Green (primary)',
          light: 'White',
          outline: 'Outline (on dark)',
          dark: 'Dark',
          link: 'Text link',
        }),
      },
      size: { type: 'radio', label: 'Size', options: labelled({ sm: 'Small', md: 'Medium', lg: 'Large' }) },
      newTab: {
        type: 'radio',
        label: 'Open in a new tab',
        options: [
          { label: 'No', value: false },
          { label: 'Yes', value: true },
        ],
      },
      style: styleField,
    },
    defaultProps: {
      label: 'Contact Us',
      href: '/contact',
      variant: 'primary',
      size: 'md',
      newTab: false,
      style: {},
    },
  },
};
