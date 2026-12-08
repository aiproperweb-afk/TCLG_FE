import { buildDefaultDocument } from './defaults';
import { CmsContent } from './CmsContent';
import { PublishedDocument } from './PublishedDocument';

/**
 * A CMS-managed page: the published version when there is one, otherwise the
 * built-in content — rendered through the same blocks the editor uses.
 */
export function CmsPage({ path }: { path: string }) {
  return <CmsContent path={path} fallback={<PublishedDocument data={buildDefaultDocument(path)} />} />;
}
