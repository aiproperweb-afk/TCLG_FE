'use client';

import { resolveAsset } from '@/lib/cms/values';
import styles from '@/styles/admin/admin.module.css';
import type { MediaItem } from '@/types/cms.types';

interface MediaCardProps {
  item: MediaItem;
  onSelect?: (item: MediaItem) => void;
  onDelete: (item: MediaItem) => void;
  onDescribe: (item: MediaItem, alt: string) => void;
}

export function MediaCard({ item, onSelect, onDelete, onDescribe }: MediaCardProps) {
  return (
    <li className={styles.mediaCard}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a plain admin thumbnail */}
      <img src={resolveAsset(item.ref)} alt={item.alt} loading="lazy" />
      <strong title={item.name}>{item.name}</strong>
      <small>{Math.ceil(item.size / 1024)} KB</small>
      <input
        className={styles.input}
        defaultValue={item.alt}
        placeholder="Describe the image"
        aria-label={`Description of ${item.name}`}
        maxLength={300}
        onBlur={(event) => {
          if (event.target.value !== item.alt) onDescribe(item, event.target.value);
        }}
      />
      <div className={styles.row}>
        {onSelect && (
          <button type="button" className={styles.primary} onClick={() => onSelect(item)}>
            Use
          </button>
        )}
        <button type="button" className={styles.danger} onClick={() => onDelete(item)}>
          Delete
        </button>
      </div>
    </li>
  );
}
