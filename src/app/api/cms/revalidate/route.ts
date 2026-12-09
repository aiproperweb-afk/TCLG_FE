import { timingSafeEqual } from 'node:crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';
import { CMS_CACHE_TAG } from '@/services/cms-public.service';

export const dynamic = 'force-dynamic';

const PATH_PATTERN = /^\/([A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)*)?$/;

const sameSecret = (given: string, expected: string) => {
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
};

/**
 * Called by the TCLG API after a page is published, unpublished or deleted, so visitors see
 * the change immediately instead of after the cached page expires. Needs REVALIDATE_SECRET
 * (the same value as in the API's environment).
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) return NextResponse.json({ message: 'Revalidation is not configured' }, { status: 503 });

  const given = request.headers.get('x-revalidate-secret') ?? '';
  if (!sameSecret(given, secret)) return NextResponse.json({ message: 'Forbidden' }, { status: 403 });

  const body = (await request.json().catch(() => null)) as { path?: unknown } | null;
  const path = typeof body?.path === 'string' ? body.path : '';
  if (!PATH_PATTERN.test(path) || path.length > 200) {
    return NextResponse.json({ message: 'Invalid path' }, { status: 400 });
  }

  // Everything read from the CMS is tagged, so one call refreshes the data...
  revalidateTag(CMS_CACHE_TAG);
  // ...and the rendered page(s) built from it. The header and footer sit in the layout of every page.
  if (path.startsWith('/_global/')) revalidatePath('/', 'layout');
  else revalidatePath(path);

  return NextResponse.json({ revalidated: true, path });
}
