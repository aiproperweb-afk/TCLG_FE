import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { fetchPublishedPage } from '@/services/cms-public.service';
import { PublishedDocument } from './PublishedDocument';

interface CmsContentProps {
  path: string;
  /** The built-in page, shown until something is published for this path. */
  fallback: ReactNode;
}

export async function CmsContent({ path, fallback }: CmsContentProps) {
  const page = await fetchPublishedPage(path);
  return page ? <PublishedDocument data={page.data} /> : fallback;
}

/** A page's metadata, with any title and description set in the CMS taking priority. */
export async function cmsMetadata(path: string, fallback: Metadata): Promise<Metadata> {
  const page = await fetchPublishedPage(path);
  const { title, description } = (page?.data.root.props ?? {}) as {
    title?: string;
    description?: string;
  };

  return {
    ...fallback,
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
  };
}
