/** Server-side reading of published CMS content. */
import { ENV } from '@/config/env.config';
import { NetworkError } from '@/errors/app-error';
import type { PublishedPage } from '@/types/cms.types';

/** How long a published page may be served before it is checked again, in seconds. */
export const CMS_REVALIDATE_SECONDS = 5;
/** Cache tag on everything read from the CMS; the revalidate endpoint drops it on publish. */
export const CMS_CACHE_TAG = 'cms';
const TIMEOUT_MS = 5_000;

const isRunningInProduction = () =>
  process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build';

/**
 * When the API cannot be reached, a running site throws so that Next.js keeps
 * serving the last good copy. Builds and development fall back to the built-in page.
 */
const unavailable = (cause: unknown) => {
  if (isRunningInProduction()) {
    throw new NetworkError('Published content could not be loaded', { cause });
  }
  console.warn('CMS unavailable, showing built-in content.');
  return null;
};

/** The published version of a page, or null when the built-in page should be shown. */
export async function fetchPublishedPage(path: string): Promise<PublishedPage | null> {
  if (!ENV.cmsServerUrl) return null;

  let response: Response;
  try {
    response = await fetch(
      `${ENV.cmsServerUrl}/cms/public/pages?path=${encodeURIComponent(path)}`,
      {
        next: { revalidate: CMS_REVALIDATE_SECONDS, tags: [CMS_CACHE_TAG] },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    );
  } catch (cause) {
    return unavailable(cause);
  }

  if (response.status === 404) return null;
  if (!response.ok) return unavailable(response.status);

  // The API answers 200 with `page: null` when nothing is published for the path.
  const body = (await response.json()) as { data: { page: PublishedPage | null } };
  return body.data.page ?? null;
}
