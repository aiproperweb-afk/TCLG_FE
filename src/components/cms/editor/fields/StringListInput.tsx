'use client';

import styles from '@/styles/admin/editor.module.css';

interface StringListInputProps {
  value: string[] | undefined;
  onChange: (value: string[]) => void;
}

/** A list of short texts, edited as one line per entry. */
export function StringListInput({ value = [], onChange }: StringListInputProps) {
  return (
    <>
      <textarea
        className={styles.input}
        rows={Math.min(10, value.length + 1)}
        value={value.join('\n')}
        onChange={(event) => onChange(event.target.value.split('\n'))}
        onBlur={() => {
          const filled = value.filter((line) => line.trim() !== '');
          if (filled.length !== value.length) onChange(filled);
        }}
      />
      <small className={styles.hint}>One entry per line.</small>
    </>
  );
}
