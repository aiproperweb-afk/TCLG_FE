'use client';

import { useEffect, useState } from 'react';
import { describeError } from '@/services/admin-api';
import * as pages from '@/services/cms-pages.service';
import type { CmsDocument, VersionSummary } from '@/types/cms.types';
import type { PageEditorState } from '../usePageEditor';

export function useVersionHistory(editor: PageEditorState, onClose: () => void) {
  const [versions, setVersions] = useState<VersionSummary[]>();
  const [preview, setPreview] = useState<{ number: number; data: CmsDocument }>();
  const [message, setMessage] = useState('');
  const id = editor.page!.id;

  useEffect(() => {
    let active = true;
    pages
      .listVersions(id)
      .then((result) => active && setVersions(result))
      .catch((error) => active && setMessage(describeError(error)));
    return () => {
      active = false;
    };
  }, [id]);

  const show = async (number: number) => {
    try {
      const version = await pages.getVersion(id, number);
      setPreview({ number, data: version.data });
    } catch (error) {
      setMessage(describeError(error));
    }
  };

  const restore = (number: number, publish: boolean) => {
    const question = publish
      ? `Make version ${number} live now? Unsaved changes will be lost.`
      : `Replace the draft with version ${number}? Unsaved changes will be lost.`;
    if (!window.confirm(question)) return;

    void editor.replace(
      () => pages.restoreVersion(id, number, editor.page!.revision, publish),
      publish ? `Version ${number} is live.` : `Version ${number} restored as a draft.`,
    );
    onClose();
  };

  return { versions, preview, message, show, restore };
}
