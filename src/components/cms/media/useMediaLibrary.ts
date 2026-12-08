'use client';

import { useCallback, useEffect, useState } from 'react';
import { describeError } from '@/services/admin-api';
import * as media from '@/services/cms-media.service';
import type { MediaItem, MediaList } from '@/types/cms.types';

export function useMediaLibrary(onSelect?: (item: MediaItem) => void) {
  const [page, setPage] = useState(1);
  const [list, setList] = useState<MediaList>();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [version, setVersion] = useState(0);
  const refresh = useCallback(() => setVersion((value) => value + 1), []);

  useEffect(() => {
    let active = true;
    media
      .listMedia(page)
      .then((result) => active && setList(result))
      .catch((error) => active && setMessage(describeError(error)));
    return () => {
      active = false;
    };
  }, [page, version]);

  const run = async (task: () => Promise<unknown>, done: string) => {
    setBusy(true);
    setMessage('');
    try {
      await task();
      setMessage(done);
      refresh();
    } catch (error) {
      setMessage(describeError(error));
    } finally {
      setBusy(false);
    }
  };

  const upload = (file: File) => {
    if (file.size > media.MAX_IMAGE_BYTES) return setMessage('The image is larger than 5 MB.');
    return run(async () => {
      const item = await media.uploadMedia(file);
      onSelect?.(item);
    }, 'Image uploaded.');
  };

  const remove = (item: MediaItem) => {
    if (!window.confirm(`Delete “${item.name}”? This cannot be undone.`)) return;
    void run(() => media.deleteMedia(item.id), 'Image deleted.');
  };

  const describe = (item: MediaItem, alt: string) =>
    void run(() => media.updateMedia(item.id, alt), 'Description saved.');

  return { page, setPage, list, message, busy, upload, remove, describe };
}
