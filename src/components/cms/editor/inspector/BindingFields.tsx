'use client';

import { getAtPath, setAtPath, type ContentPath } from '@/lib/cms/content';
import { fieldLabel } from '@/lib/cms/labels';
import { isSafeUrl } from '@/lib/cms/values';
import styles from '@/styles/admin/editor.module.css';
import type { SectionContent } from '@/types/cms.types';
import { LinkInput } from '../fields/LinkInput';
import { MediaInput } from '../fields/MediaInput';
import type { ElementBinding } from '../selection/editor-context';

interface BindingFieldsProps {
  bindings: ElementBinding[];
  content: SectionContent;
  onChange: (content: SectionContent) => void;
}

/** "cards.2.title" → "Cards 3 › Title". */
const pathLabel = (path: ContentPath) =>
  path
    .map((step) => (typeof step === 'number' ? `${step + 1}` : fieldLabel(step)))
    .join(' ')
    .replace(/(\d+) /g, '$1 › ');

/** The text, images and links shown by the selected element. */
export function BindingFields({ bindings, content, onChange }: BindingFieldsProps) {
  if (bindings.length === 0) {
    return (
      <p className={styles.hint}>
        This element has no editable content of its own. Choose an element inside it below, or edit
        the section’s content in Section settings.
      </p>
    );
  }

  return bindings.map(({ path, kind }) => {
    const value = getAtPath(content, path);
    if (typeof value !== 'string') return null;
    const label = pathLabel(path);
    const set = (next: string) => onChange(setAtPath(content, path, next));

    return (
      <div key={path.join('.')} className={styles.control}>
        <span>{label}</span>
        {kind === 'image' && <MediaInput value={value} onChange={set} label={label} />}
        {kind === 'link' && (
          <LinkInput value={value} onChange={set} isValid={isSafeUrl} label={label} />
        )}
        {kind === 'text' && (
          <textarea
            className={styles.input}
            aria-label={label}
            rows={Math.min(
              8,
              Math.ceil(value.length / 34) + (value.match(/\n/g)?.length ?? 0) || 1,
            )}
            maxLength={10_000}
            value={value}
            onChange={(event) => set(event.target.value)}
          />
        )}
      </div>
    );
  });
}
