import { Render } from '@puckeditor/core/rsc';
import { buildDocumentCss } from '@/lib/cms/document-css';
import type { CmsDocument } from '@/types/cms.types';
import { publicConfig } from './public-config';

/** A published page: its stylesheet, then its blocks drawn by Puck. */
export function PublishedDocument({ data }: { data: CmsDocument }) {
  return (
    <>
      {/* Every value is checked against a strict pattern before it reaches this text. */}
      <style dangerouslySetInnerHTML={{ __html: buildDocumentCss(data) }} />
      <Render config={publicConfig} data={data} />
    </>
  );
}
