'use client';

import styles from '@/styles/admin/editor.module.css';
import * as pages from '@/services/cms-pages.service';
import type { PageDetail } from '@/types/cms.types';
import type { PageEditorState } from '../usePageEditor';

const confirmThen = (question: string, action: () => void) => {
  if (window.confirm(question)) action();
};

/** Discard, unpublish, save and publish. */
export function PublishActions({ editor, page }: { editor: PageEditorState; page: PageDetail }) {
  const { busy, dirty, conflict, store, replace } = editor;
  const disabled = busy || conflict;
  const hasSavedDraft = page.draft !== null;

  const discard = () =>
    void replace(() => pages.discardDraft(page.id, page.revision), 'Draft discarded.');
  const unpublish = () =>
    void replace(() => pages.unpublishPage(page.id, page.revision), 'Page unpublished.');
  const save = () =>
    void store((data) => pages.saveDraft(page.id, page.revision, data), 'Draft saved.');
  const publish = () =>
    void store(
      (data) => pages.publishPage(page.id, page.revision, data),
      'Published. The live site updates within a few seconds.',
    );

  return (
    <>
      <button
        type="button"
        disabled={disabled || (!dirty && !hasSavedDraft)}
        onClick={() => confirmThen('Discard the draft and all unsaved changes?', discard)}
      >
        Discard draft
      </button>
      <button
        type="button"
        disabled={disabled || !page.publishedAt}
        onClick={() =>
          confirmThen('Take the published version offline? It is kept as a draft.', unpublish)
        }
      >
        Unpublish
      </button>
      <button type="button" disabled={disabled} onClick={save}>
        Save draft
      </button>
      <button
        type="button"
        className={styles.publish}
        disabled={disabled}
        onClick={() => confirmThen('Publish this version to the live website?', publish)}
      >
        Publish
      </button>
    </>
  );
}
