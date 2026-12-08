'use client';

import { STYLE_GROUPS } from '@/lib/cms/style-properties';
import styles from '@/styles/admin/editor.module.css';
import type { Declarations, StyleSet } from '@/types/cms.types';
import { BREAKPOINT_WIDTHS, BREAKPOINTS, useBreakpoint } from '../useBreakpoint';
import { StyleControl } from './StyleControl';

interface StyleEditorProps {
  value: StyleSet | undefined;
  onChange: (value: StyleSet) => void;
}

const withValue = (declarations: Declarations, key: string, value: string) => {
  const next = { ...declarations, [key]: value };
  if (value === '') delete next[key];
  return next;
};

/** Style controls for the screen size currently shown in the canvas. */
export function StyleEditor({ value = {}, onChange }: StyleEditorProps) {
  const { breakpoint, show } = useBreakpoint();
  const current = value[breakpoint] ?? {};

  const set = (key: string, next: string) =>
    onChange({ ...value, [breakpoint]: withValue(current, key, next) });

  return (
    <div className={styles.styleEditor}>
      <div className={styles.tabs} role="group" aria-label="Screen size">
        {BREAKPOINTS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={breakpoint === name}
            onClick={() => show(BREAKPOINT_WIDTHS[name])}
          >
            {name}
            {Object.keys(value[name] ?? {}).length > 0 && ' •'}
          </button>
        ))}
      </div>
      <p className={styles.hint}>
        {breakpoint === 'desktop'
          ? 'Desktop styles also apply to smaller screens unless overridden there.'
          : `Changes here affect ${breakpoint} screens only${
              breakpoint === 'tablet' ? ' (and phones, unless overridden)' : ''
            }.`}
      </p>
      {STYLE_GROUPS.map((group) => {
        const used = group.properties.filter((property) => current[property.key]).length;
        return (
          <details key={group.title} className={styles.group}>
            <summary>
              {group.title}
              {used > 0 && ` (${used})`}
            </summary>
            {group.properties.map((property) => (
              <StyleControl
                key={`${breakpoint}-${property.key}`}
                property={property}
                value={current[property.key]}
                onChange={(next) => set(property.key, next)}
              />
            ))}
          </details>
        );
      })}
      {Object.keys(current).length > 0 && (
        <button
          type="button"
          className={styles.button}
          onClick={() => onChange({ ...value, [breakpoint]: {} })}
        >
          Reset {breakpoint} styles
        </button>
      )}
    </div>
  );
}
