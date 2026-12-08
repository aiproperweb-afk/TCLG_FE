'use client';

import { useState } from 'react';
import styles from '@/styles/admin/editor.module.css';

interface LinkInputProps {
  value: string | undefined;
  onChange: (value: string) => void;
  isValid: (value: string) => boolean;
  label?: string;
}

/** A link that is applied only while it is a safe address. */
export function LinkInput({ value = '', onChange, isValid, label }: LinkInputProps) {
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <>
      <input
        className={styles.input}
        aria-label={label}
        aria-invalid={draft !== null}
        value={draft ?? value}
        placeholder="/contact, #section or https://…"
        onChange={(event) => {
          const next = event.target.value;
          if (isValid(next)) {
            setDraft(null);
            onChange(next);
          } else setDraft(next);
        }}
        onBlur={() => setDraft(null)}
      />
      {draft !== null && (
        <small className={styles.error}>
          Use a path, #anchor, http(s), mailto: or tel: address.
        </small>
      )}
    </>
  );
}
