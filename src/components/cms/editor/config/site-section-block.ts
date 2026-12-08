import type { ComponentConfig, Field, Fields } from '@puckeditor/core';
import { cloneJson, conformContent } from '@/lib/cms/content';
import type { SectionContent } from '@/types/cms.types';
import { findSection, SECTIONS } from '../../sections/registry';
import { contentFields } from '../fields/content-fields';
import { styleField } from './shared-fields';

const DEFAULT_SECTION = 'shared.cta';

const sectionField: Field = {
  type: 'select',
  label: 'Website section',
  options: Object.entries(SECTIONS).map(([value, { label }]) => ({ value, label })),
};

const fieldsFor = (section: string, content: unknown): Fields => {
  const definition = findSection(section);
  const base = { section: sectionField, style: styleField as Field };
  if (!definition) return base;

  const current = conformContent(definition.content, content, definition.optional);
  return {
    section: sectionField,
    content: {
      type: 'object',
      label: 'Content',
      // The page's own fields come first; the section's defaults add optional ones.
      objectFields: contentFields({ ...definition.content, ...current }),
    } as Field,
    style: styleField as Field,
  };
};

export const siteSectionBlock: Omit<ComponentConfig, 'render'> = {
  label: 'Website section',
  fields: fieldsFor(DEFAULT_SECTION, SECTIONS[DEFAULT_SECTION].content),
  defaultProps: {
    section: DEFAULT_SECTION,
    content: cloneJson(SECTIONS[DEFAULT_SECTION].content),
    style: {},
    elements: {},
  },
  resolveFields: (data) => {
    const props = data.props as unknown as { section: string; content: SectionContent };
    return fieldsFor(props.section, props.content);
  },
  // Choosing another section starts it with that section's own content.
  resolveData: (data, { lastData }) => {
    const props = data.props as unknown as { section: string };
    const previous = (lastData?.props as unknown as { section?: string } | undefined)?.section;
    if (!previous || previous === props.section) return data;

    const definition = findSection(props.section);
    if (!definition) return data;
    return {
      ...data,
      props: { ...data.props, content: cloneJson(definition.content), elements: {} },
    };
  },
};
