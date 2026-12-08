import type { MediaItem, MediaList } from '@/types/cms.types';
import { adminRequest } from './admin-api';

const BASE = '/cms/admin/media';
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/avif'];

export const listMedia = (page = 1) => adminRequest<MediaList>(`${BASE}?page=${page}&limit=24`);

export const uploadMedia = async (file: File) => {
  const query = new URLSearchParams({ name: file.name.slice(-150) });
  const result = await adminRequest<{ media: MediaItem }>(`${BASE}?${query}`, {
    method: 'POST',
    file,
  });
  return result.media;
};

export const updateMedia = (id: string, alt: string) =>
  adminRequest<{ media: MediaItem }>(`${BASE}/${id}`, { method: 'PATCH', json: { alt } });

export const deleteMedia = (id: string) =>
  adminRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
