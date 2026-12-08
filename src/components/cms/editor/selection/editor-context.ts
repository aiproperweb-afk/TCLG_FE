'use client';

import { createContext, useContext } from 'react';
import type { ContentPath } from '@/lib/cms/content';

export interface ElementBinding {
  path: ContentPath;
  kind: 'text' | 'image' | 'link';
}

/** One element inside a website section, chosen on the canvas. */
export interface ElementSelection {
  nodeId: string;
  /** Position of the element below its section, e.g. "section:0>div:1>h2:0". */
  path: string;
  summary: string;
  /** Content fields visible inside the element. */
  bindings: ElementBinding[];
  parentPath: string | null;
  children: { path: string; summary: string }[];
}

interface EditorState {
  selection: ElementSelection | null;
  setSelection: (selection: ElementSelection | null) => void;
  /** The canvas document, once the editor has drawn it. */
  canvas: Document | null;
  setCanvas: (canvas: Document) => void;
  /** Resize snapping in pixels; 0 turns it off. */
  grid: number;
}

export const EditorContext = createContext<EditorState | null>(null);

export const useEditor = () => {
  const state = useContext(EditorContext);
  if (!state) throw new Error('Editor components must be used inside the page editor');
  return state;
};
