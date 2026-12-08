'use client';

import { useState, type FormEvent } from 'react';
import styles from '@/styles/admin/admin.module.css';

interface NewPageFormProps {
  onCreate: (title: string, path: string) => Promise<void>;
}

export function NewPageForm({ onCreate }: NewPageFormProps) {
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    await onCreate(String(form.get('title')).trim(), String(form.get('path')).trim());
    setBusy(false);
  };

  return (
    <form className={styles.newPage} onSubmit={(event) => void submit(event)}>
      <label>
        New page title
        <input className={styles.input} name="title" required maxLength={150} />
      </label>
      <label>
        Address
        <input
          className={styles.input}
          name="path"
          required
          maxLength={120}
          placeholder="/spring-offer"
          pattern="(/[a-z0-9]+(-[a-z0-9]+)*){1,4}"
          title="Lowercase letters, numbers and hyphens, starting with /"
        />
      </label>
      <button type="submit" className={styles.primary} disabled={busy}>
        Create page
      </button>
    </form>
  );
}
