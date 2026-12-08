import type { ComponentConfig } from '@puckeditor/core';
import { contentSlot, labelled, linkField, styleField } from './shared-fields';

type Controls = Omit<ComponentConfig, 'render'>;

export const layoutBlocks: Record<string, Controls> = {
  Section: {
    label: 'Section',
    fields: {
      content: contentSlot,
      tone: {
        type: 'select',
        label: 'Background',
        options: labelled({
          white: 'White',
          sand: 'Sand',
          mist: 'Mist grey',
          plum: 'Plum',
          night: 'Night',
          brand: 'Brand green',
        }),
      },
      width: {
        type: 'select',
        label: 'Content width',
        options: labelled({ container: 'Standard', wide: 'Wide', narrow: 'Narrow', full: 'Full width' }),
      },
      anchor: { type: 'text', label: 'Anchor name (for #links)' },
      style: styleField,
    },
    defaultProps: { content: [], tone: 'white', width: 'container', anchor: '', style: {} },
  },
  Grid: {
    label: 'Grid / columns',
    fields: { content: contentSlot, style: styleField },
    defaultProps: {
      content: [],
      style: { desktop: { columns: '3' }, tablet: { columns: '2' }, mobile: { columns: '1' } },
    },
  },
  Flex: {
    label: 'Flex container (row / column)',
    fields: {
      content: contentSlot,
      direction: { type: 'radio', label: 'Direction', options: labelled({ row: 'Row', column: 'Column' }) },
      align: {
        type: 'select',
        label: 'Align items',
        options: labelled({ stretch: 'Stretch', 'flex-start': 'Start', center: 'Centre', 'flex-end': 'End' }),
      },
      justify: {
        type: 'select',
        label: 'Distribute',
        options: labelled({
          'flex-start': 'Start',
          center: 'Centre',
          'flex-end': 'End',
          'space-between': 'Space between',
        }),
      },
      wrap: { type: 'radio', label: 'Wrap', options: labelled({ wrap: 'Wrap', nowrap: 'No wrap' }) },
      style: styleField,
    },
    defaultProps: { content: [], direction: 'row', align: 'center', justify: 'flex-start', wrap: 'wrap', style: {} },
  },
  Card: {
    label: 'Card',
    fields: {
      content: contentSlot,
      variant: {
        type: 'select',
        label: 'Look',
        options: labelled({
          elevated: 'Elevated',
          tinted: 'Tinted (sand)',
          outlined: 'Outlined',
          flat: 'Flat',
          dark: 'Dark',
        }),
      },
      href: linkField,
      style: styleField,
    },
    defaultProps: {
      content: [
        { type: 'Icon', props: { name: 'Sparkles', label: '', style: {} } },
        { type: 'Heading', props: { text: 'Feature title', level: '3', style: {} } },
        { type: 'Text', props: { text: 'Describe this feature in a sentence or two.', style: {} } },
      ],
      variant: 'elevated',
      href: '',
      style: {},
    },
  },
  Spacer: {
    label: 'Spacer',
    fields: { style: styleField },
    defaultProps: { style: { desktop: { height: '48px' } } },
  },
  Divider: { label: 'Divider', fields: { style: styleField }, defaultProps: { style: {} } },
};
