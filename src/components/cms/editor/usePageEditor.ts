'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { describeError, AdminRequestError } from '@/services/admin-api';
import * as pages from '@/services/cms-pages.service';
import type { CmsDocument, PageDetail } from '@/types/cms.types';
import { buildDefaultDocument } from '../defaults';

/** The document the editor starts from: draft, else live version, else built-in page. */
const startingDocument = (page: PageDetail): CmsDocument =>
  page.draft ?? page.published ?? buildDefaultDocument(page.path);

const serialize = (data: CmsDocument) => JSON.stringify([data.root.props ?? {}, data.content]);

/** Loads one page and performs every change to it, guarding against stale writes. */
export function usePageEditor(id: string) {
  const [page, setPage] = useState<PageDetail>();
  const [session, setSession] = useState<{ key: number; data: CmsDocument }>();
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [conflict, setConflict] = useState(false);
  const latest = useRef<CmsDocument>(null);
  const saved = useRef('');

  /** Shows a page afresh, replacing whatever the canvas holds. */
  const open = useCallback((next: PageDetail) => {
    const data = startingDocument(next);
    latest.current = data;
    saved.current = serialize(data);
    setPage(next);
    setDirty(false);
    setConflict(false);
    setSession((previous) => ({ key: (previous?.key ?? 0) + 1, data }));
  }, []);

  const reload = useCallback(async () => {
    try {
      open(await pages.getPage(id));
      setMessage('');
    } catch (error) {
      setMessage(describeError(error));
    }
  }, [id, open]);

  useEffect(() => {
    let active = true;
    pages
      .getPage(id)
      .then((next) => active && open(next))
      .catch((error) => active && setMessage(describeError(error)));
    return () => {
      active = false;
    };
  }, [id, open]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  const change = (data: CmsDocument) => {
    const edited = serialize(data) !== saved.current;
    // An earlier "saved" message must not hide that there are new changes.
    if (edited && serialize(data) !== serialize(latest.current!) && !conflict) setMessage('');
    latest.current = data;
    setDirty(edited);
  };

  const run = async (task: () => Promise<void>, done: string) => {
    if (busy) return;
    setBusy(true);
    setMessage('');
    try {
      await task();
      setMessage(done);
    } catch (error) {
      setConflict(error instanceof AdminRequestError && error.status === 409);
      setMessage(describeError(error));
    } finally {
      setBusy(false);
    }
  };

  /** Keeps the canvas (and its undo history) after storing what it shows. */
  const store = (send: (data: CmsDocument) => Promise<PageDetail>, done: string) =>
    run(async () => {
      const data = latest.current!;
      const next = await send(data);
      saved.current = serialize(data);
      setPage(next);
      setDirty(serialize(latest.current!) !== saved.current);
    }, done);

  const replace = (send: () => Promise<PageDetail>, done: string) =>
    run(async () => open(await send()), done);

  return { page, session, message, busy, dirty, conflict, change, reload, store, replace };
}

export type PageEditorState = ReturnType<typeof usePageEditor>;
