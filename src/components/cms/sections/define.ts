import type { ReactNode } from 'react';
import type { SectionContent } from '@/types/cms.types';

/** An existing website section that editors can place and change. */
export interface SectionDefinition {
  label: string;
  /** Starting content when the section is added; also the shape stored content must keep. */
  content: SectionContent;
  /** Top-level fields a page may leave out. */
  optional: string[];
  render: (content: SectionContent) => ReactNode;
}

export function defineSection<T extends object>(
  label: string,
  content: T,
  render: (content: T) => ReactNode,
  optional: string[] = [],
): SectionDefinition {
  return {
    label,
    // A JSON copy drops undefined values and detaches the shared content objects.
    content: JSON.parse(JSON.stringify(content)) as SectionContent,
    optional,
    render: render as unknown as SectionDefinition['render'],
  };
}
