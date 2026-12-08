import { conformContent, resolveContentAssets } from '@/lib/cms/content';
import type { SectionContent } from '@/types/cms.types';
import { findSection } from '../sections/registry';
import type { BlockProps } from './containers';

interface SiteSectionBlockProps extends BlockProps {
  section: string;
  content: SectionContent;
}

/** An existing website section, rendered by its own component with the stored content. */
export function SiteSectionBlock({
  id,
  puck: { dragRef: attach, isEditing },
  section,
  content,
}: SiteSectionBlockProps) {
  const definition = findSection(section);
  if (!definition) return null;

  const safe = conformContent(definition.content, content, definition.optional);
  const resolved = resolveContentAssets(safe) as SectionContent;

  return (
    <div
      ref={attach}
      data-cms-id={id}
      data-cms-section={section}
      // Sections keep their own state; remounting on change keeps the editor canvas exact.
      key={isEditing ? JSON.stringify(resolved) : undefined}
    >
      {definition.render(resolved)}
    </div>
  );
}
