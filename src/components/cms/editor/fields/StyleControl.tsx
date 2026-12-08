'use client';

import { useId, useState } from 'react';
import type { StyleProperty } from '@/lib/cms/style-properties';
import { isValidValue } from '@/lib/cms/values';
import styles from '@/styles/admin/editor.module.css';
import { MediaInput } from './MediaInput';

const TOKENS = [
  'brand',
  'brand-dark',
  'brand-ink',
  'ink',
  'plum',
  'night',
  'charcoal',
  'muted',
  'line',
  'sand',
  'mist',
  'white',
].map((name) => `var(--color-${name})`);

interface StyleControlProps {
  property: StyleProperty;
  value: string | undefined;
  onChange: (value: string) => void;
}

/** A text value that is applied only once it is valid. */
function ValueInput({ property, value = '', onChange, id }: StyleControlProps & { id: string }) {
  const [draft, setDraft] = useState<string | null>(null);
  const kind = property.kind!;

  const type = (next: string) => {
    if (next === '' || isValidValue(kind, next)) {
      setDraft(null);
      onChange(next);
    } else setDraft(next);
  };

  const finish = () => {
    // A bare number means pixels.
    if (draft && isValidValue(kind, `${draft}px`)) onChange(`${draft}px`);
    setDraft(null);
  };

  return (
    <input
      id={id}
      className={styles.input}
      value={draft ?? value}
      placeholder={property.placeholder}
      aria-invalid={draft !== null}
      onChange={(event) => type(event.target.value.trim())}
      onBlur={finish}
      onKeyDown={(event) => event.key === 'Enter' && finish()}
    />
  );
}

function ColorExtras({ property, value, onChange }: StyleControlProps) {
  return (
    <>
      <input
        type="color"
        className={styles.swatch}
        aria-label={`${property.label} picker`}
        value={/^#[0-9a-fA-F]{6}$/.test(value ?? '') ? value : '#000000'}
        onChange={(event) => onChange(event.target.value)}
      />
      <select
        className={styles.input}
        aria-label={`${property.label} from the brand palette`}
        value={TOKENS.includes(value ?? '') ? value : ''}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Brand colours</option>
        {TOKENS.map((token) => (
          <option key={token} value={token}>
            {token.slice(12, -1)}
          </option>
        ))}
      </select>
    </>
  );
}

export function StyleControl(props: StyleControlProps) {
  const { property, value, onChange } = props;
  const id = useId();

  return (
    <div className={styles.control}>
      <label htmlFor={id}>{property.label}</label>
      {property.options && (
        <select
          id={id}
          className={styles.input}
          value={value ?? ''}
          onChange={(event) => onChange(event.target.value)}
        >
          <option value="">Default</option>
          {property.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      )}
      {property.image && (
        <MediaInput value={value} onChange={onChange} label={property.label} allowEmpty />
      )}
      {property.kind && (
        <div className={styles.row}>
          <ValueInput {...props} id={id} />
          {property.kind === 'color' && <ColorExtras {...props} />}
        </div>
      )}
    </div>
  );
}
