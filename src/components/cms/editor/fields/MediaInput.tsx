'use client';

import { useState } from 'react';
import { createPortal } from 'react-dom';
import { isAssetRef, resolveAsset } from '@/lib/cms/values';
import styles from '@/styles/admin/editor.module.css';
import { MediaLibrary } from '../../media/MediaLibrary';
import { Modal } from '../../media/Modal';

interface MediaInputProps {
  value: string | undefined;
  onChange: (value: string) => void;
  label: string;
  allowEmpty?: boolean;
}

/** Shows an image reference with a button that opens the media library. */
export function MediaInput({ value = '', onChange, label, allowEmpty }: MediaInputProps) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string | null>(null);

  const type = (next: string) => {
    if (isAssetRef(next) || (allowEmpty && next === '')) {
      setDraft(null);
      onChange(next);
    } else setDraft(next);
  };

  return (
    <div className={styles.media}>
      {value && (
        // eslint-disable-next-line @next/next/no-img-element -- a plain editor thumbnail
        <img src={resolveAsset(value)} alt="" />
      )}
      <input
        className={styles.input}
        aria-label={label}
        aria-invalid={draft !== null}
        value={draft ?? value}
        placeholder="/images/… or choose an image"
        onChange={(event) => type(event.target.value)}
        onBlur={() => setDraft(null)}
      />
      <div className={styles.row}>
        <button type="button" className={styles.button} onClick={() => setOpen(true)}>
          Media library
        </button>
        {allowEmpty && value && (
          <button type="button" className={styles.button} onClick={() => onChange('')}>
            Remove
          </button>
        )}
      </div>
      {open &&
        createPortal(
          <Modal title="Media library" onClose={() => setOpen(false)}>
            <MediaLibrary
              onSelect={(item) => {
                onChange(item.ref);
                setOpen(false);
              }}
            />
          </Modal>,
          document.body,
        )}
    </div>
  );
}
