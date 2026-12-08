'use client';

import dynamic from 'next/dynamic';

// The editor needs the browser (iframes, pointer events), so it is never server rendered.
const PageEditor = dynamic(
  () => import('@/components/cms/editor/PageEditor').then((module) => module.PageEditor),
  { ssr: false, loading: () => <p role="status">Loading the editor…</p> },
);

export function EditorLoader({ id }: { id: string }) {
  return <PageEditor id={id} />;
}
