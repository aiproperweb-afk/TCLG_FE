'use client';

import Link from 'next/link';
import styles from '@/styles/admin/editor.module.css';
import type { PageEditorState } from '../usePageEditor';
import { PublishActions } from './PublishActions';

interface EditorToolbarProps {
  editor: PageEditorState;
  grid: number;
  onGridChange: (grid: number) => void;
  onHistory: () => void;
}

const isGlobal = (path: string) => path.startsWith('/_global/');

/** Page-level actions: saving, publishing, history and view options. */
export function EditorToolbar({ editor, grid, onGridChange, onHistory }: EditorToolbarProps) {
  const { page, busy, dirty, conflict, message, reload } = editor;
  if (!page) return null;

  return (
    <div className={styles.toolbar}>
      <Link
        href="/admin/pages"
        onClick={(event) => {
          if (dirty && !window.confirm('Leave the editor and lose unsaved changes?')) {
            event.preventDefault();
          }
        }}
      >
        ← Pages
      </Link>
      <h1>{page.title}</h1>
      <span className={styles.badge}>
        {page.publishedAt ? 'Published' : 'Not published'}
        {page.draft ? ' · draft saved' : ''}
      </span>
      <p role="status" className={styles.status}>
        {busy ? 'Working…' : message || (dirty ? 'Unsaved changes' : '')}
      </p>
      <label className={styles.inline}>
        Resize snap
        <select value={grid} onChange={(event) => onGridChange(Number(event.target.value))}>
          <option value={0}>Off</option>
          <option value={4}>4 px</option>
          <option value={8}>8 px</option>
          <option value={16}>16 px</option>
        </select>
      </label>
      {conflict && (
        <button
          type="button"
          onClick={() => {
            if (window.confirm('Reload and lose your unsaved changes?')) void reload();
          }}
        >
          Reload latest
        </button>
      )}
      <button type="button" disabled={busy || conflict} onClick={onHistory}>
        History
      </button>
      {!isGlobal(page.path) && page.publishedAt && (
        <a href={page.path} target="_blank" rel="noopener noreferrer">
          View live
        </a>
      )}
      <PublishActions editor={editor} page={page} />
    </div>
  );
}
