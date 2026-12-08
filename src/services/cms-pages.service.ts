import type { CmsDocument, PageDetail, PageSummary, VersionSummary } from '@/types/cms.types';
import { adminRequest } from './admin-api';

const BASE = '/cms/admin/pages';
type PageResult = { page: PageDetail };

const post = async (path: string, json: object) =>
  (await adminRequest<PageResult>(`${BASE}${path}`, { method: 'POST', json })).page;

export const listPages = async () => (await adminRequest<{ pages: PageSummary[] }>(BASE)).pages;

export const getPage = async (id: string) => (await adminRequest<PageResult>(`${BASE}/${id}`)).page;

export const createPage = (title: string, path: string) => post('', { title, path });

export const saveDraft = async (id: string, revision: number, data: CmsDocument) =>
  (
    await adminRequest<PageResult>(`${BASE}/${id}/draft`, {
      method: 'PUT',
      json: { revision, data },
    })
  ).page;

export const publishPage = (id: string, revision: number, data?: CmsDocument) =>
  post(`/${id}/publish`, { revision, data });

export const discardDraft = (id: string, revision: number) =>
  post(`/${id}/discard-draft`, { revision });

export const unpublishPage = (id: string, revision: number) =>
  post(`/${id}/unpublish`, { revision });

export const deletePage = (id: string, revision: number) =>
  adminRequest<void>(`${BASE}/${id}`, { method: 'DELETE', json: { revision } });

export const listVersions = async (id: string) =>
  (await adminRequest<{ versions: VersionSummary[] }>(`${BASE}/${id}/versions`)).versions;

export const getVersion = async (id: string, number: number) =>
  (await adminRequest<{ version: { data: CmsDocument } }>(`${BASE}/${id}/versions/${number}`))
    .version;

export const restoreVersion = (id: string, number: number, revision: number, publish: boolean) =>
  post(`/${id}/versions/${number}/restore`, { revision, publish });
