'use client';

import { MediaLibrary } from '@/components/cms/media/MediaLibrary';
import styles from '@/styles/admin/admin.module.css';

export function MediaPage() {
  return (
    <div className={styles.page}>
      <h1>Media library</h1>
      <MediaLibrary />
    </div>
  );
}
