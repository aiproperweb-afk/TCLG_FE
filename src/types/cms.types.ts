/** Shapes of CMS documents and API responses. */
import type { Data } from '@puckeditor/core';

export type Breakpoint = 'desktop' | 'tablet' | 'mobile';

/** One breakpoint's style values, keyed by property name. */
export type Declarations = Record<string, string | undefined>;

export type StyleSet = Partial<Record<Breakpoint, Declarations>>;

export interface CmsNodeProps {
  id: string;
  [key: string]: unknown;
}

export interface CmsNode {
  type: string;
  props: CmsNodeProps;
}

/** A stored page: Puck's data format. */
export type CmsDocument = Data;

export type SectionContent = Record<string, unknown>;

export interface SiteSectionProps {
  id: string;
  section: string;
  content: SectionContent;
  style?: StyleSet;
  /** Styles of individual elements inside the section, keyed by element path. */
  elements?: Record<string, StyleSet>;
}

export interface PageSummary {
  id: string;
  path: string;
  title: string;
  kind: 'catalog' | 'custom';
  group: string;
  revision: number;
  hasDraft: boolean;
  isPublished: boolean;
  publishedAt: string | null;
  publishedVersion: number | null;
  updatedAt: string;
}

export interface PageDetail extends Omit<PageSummary, 'hasDraft' | 'isPublished'> {
  schemaVersion: number;
  draft: CmsDocument | null;
  published: CmsDocument | null;
}

export interface VersionSummary {
  number: number;
  note: string;
  createdAt: string;
  createdBy: string;
}

export interface MediaItem {
  id: string;
  /** The value stored in documents, e.g. "media:abc…". */
  ref: string;
  name: string;
  alt: string;
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
  createdAt: string;
}

export interface MediaList {
  items: MediaItem[];
  total: number;
  page: number;
  limit: number;
}

export interface PublishedPage {
  path: string;
  title: string;
  data: CmsDocument;
  version: number | null;
  publishedAt: string | null;
}
