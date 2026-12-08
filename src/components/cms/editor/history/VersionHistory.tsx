'use client';

import { Render } from '@puckeditor/core';
import { buildDocumentCss } from '@/lib/cms/document-css';
import styles from '@/styles/admin/editor.module.css';
import type { VersionSummary } from '@/types/cms.types';
import { Modal } from '../../media/Modal';
import { publicConfig } from '../../public-config';
import type { PageEditorState } from '../usePageEditor';
import { useVersionHistory } from './useVersionHistory';

interface RowProps {
  version: VersionSummary;
  live: boolean;
  disabled: boolean;
  onPreview: () => void;
  onRestore: (publish: boolean) => void;
}

function VersionRow({ version, live, disabled, onPreview, onRestore }: RowProps) {
  return (
    <li className={styles.version}>
      <div>
        <strong>Version {version.number}</strong>
        {live && <span className={styles.badge}>Live</span>}
        <p>
          {new Date(version.createdAt).toLocaleString()} · {version.createdBy}
          {version.note && ` · ${version.note}`}
        </p>
      </div>
      <button type="button" onClick={onPreview}>
        Preview
      </button>
      <button type="button" disabled={disabled} onClick={() => onRestore(false)}>
        Restore as draft
      </button>
      <button type="button" disabled={disabled || live} onClick={() => onRestore(true)}>
        Roll back live
      </button>
    </li>
  );
}

export function VersionHistory({
  editor,
  onClose,
}: {
  editor: PageEditorState;
  onClose: () => void;
}) {
  const history = useVersionHistory(editor, onClose);
  const { versions, preview, message } = history;

  return (
    <Modal title="Version history" onClose={onClose}>
      <p role="status">{message}</p>
      {versions?.length === 0 && <p>Nothing has been published yet.</p>}
      <ul>
        {versions?.map((version) => (
          <VersionRow
            key={version.number}
            version={version}
            live={editor.page?.publishedVersion === version.number}
            disabled={editor.busy || editor.conflict}
            onPreview={() => void history.show(version.number)}
            onRestore={(publish) => history.restore(version.number, publish)}
          />
        ))}
      </ul>
      {preview && (
        <section aria-label={`Preview of version ${preview.number}`}>
          <h3>Preview of version {preview.number}</h3>
          <div className={styles.versionPreview} inert>
            <style dangerouslySetInnerHTML={{ __html: buildDocumentCss(preview.data) }} />
            <Render config={publicConfig} data={preview.data} />
          </div>
        </section>
      )}
    </Modal>
  );
}
