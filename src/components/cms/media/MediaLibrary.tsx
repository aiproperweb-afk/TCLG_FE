'use client';

import styles from '@/styles/admin/admin.module.css';
import { IMAGE_TYPES } from '@/services/cms-media.service';
import type { MediaItem } from '@/types/cms.types';
import { MediaCard } from './MediaCard';
import { useMediaLibrary } from './useMediaLibrary';

/** Uploaded images. With `onSelect`, choosing one returns it to the caller. */
export function MediaLibrary({ onSelect }: { onSelect?: (item: MediaItem) => void }) {
  const library = useMediaLibrary(onSelect);
  const { list, message, busy } = library;
  const pageCount = list ? Math.max(1, Math.ceil(list.total / list.limit)) : 1;

  return (
    <div className={styles.stack}>
      <label className={styles.upload}>
        <span>{busy ? 'Uploading…' : 'Upload image (PNG, JPEG, WebP, GIF, AVIF, up to 5 MB)'}</span>
        <input
          type="file"
          accept={IMAGE_TYPES.join(',')}
          disabled={busy}
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void library.upload(file);
            event.target.value = '';
          }}
        />
      </label>
      <p role="status" className={styles.message}>
        {message}
      </p>
      {list?.items.length === 0 && <p>No images uploaded yet.</p>}
      <ul className={styles.mediaGrid}>
        {list?.items.map((item) => (
          <MediaCard
            key={item.id}
            item={item}
            onSelect={onSelect}
            onDelete={library.remove}
            onDescribe={library.describe}
          />
        ))}
      </ul>
      {pageCount > 1 && (
        <div className={styles.row}>
          <button
            type="button"
            className={styles.button}
            disabled={library.page <= 1}
            onClick={() => library.setPage(library.page - 1)}
          >
            Newer
          </button>
          <span>
            Page {library.page} of {pageCount}
          </span>
          <button
            type="button"
            className={styles.button}
            disabled={library.page >= pageCount}
            onClick={() => library.setPage(library.page + 1)}
          >
            Older
          </button>
        </div>
      )}
    </div>
  );
}
