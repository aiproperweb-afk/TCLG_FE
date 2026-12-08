/**
 * Serves CMS images from the website's own address, so pages can use them like any
 * local file regardless of where the API runs.
 */
import { ENV } from '@/config/env.config';

const MEDIA_ID = /^[a-f0-9]{24}$/;
const missing = () => new Response('Not found', { status: 404 });

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  if (!ENV.cmsServerUrl || !MEDIA_ID.test(id)) return missing();

  let upstream: Response;
  try {
    upstream = await fetch(`${ENV.cmsServerUrl}/cms/public/media/${id}`, { cache: 'no-store' });
  } catch {
    return new Response('Image service unavailable', { status: 502 });
  }

  const type = upstream.headers.get('content-type') ?? '';
  if (!upstream.ok || !type.startsWith('image/')) return missing();

  return new Response(upstream.body, {
    headers: {
      'Content-Type': type,
      // An id always refers to the same bytes.
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'",
    },
  });
}
