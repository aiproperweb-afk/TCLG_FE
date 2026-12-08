'use client';

import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { ROUTES } from '@/constants/routes';
import { describeError } from '@/services/admin-api';
import * as service from '@/services/cms-pages.service';
import type { PageSummary } from '@/types/cms.types';

export function usePages() {
  const router = useRouter();
  const [pages, setPages] = useState<PageSummary[]>();
  const [message, setMessage] = useState('');
  const [version, setVersion] = useState(0);
  const refresh = useCallback(() => setVersion((value) => value + 1), []);

  useEffect(() => {
    let active = true;
    service
      .listPages()
      .then((result) => active && setPages(result))
      .catch((error) => active && setMessage(describeError(error)));
    return () => {
      active = false;
    };
  }, [version]);

  const create = async (title: string, path: string) => {
    try {
      const page = await service.createPage(title, path);
      router.push(ROUTES.admin.editPage(page.id));
    } catch (error) {
      setMessage(describeError(error));
    }
  };

  const remove = (page: PageSummary) => {
    const question = `Delete “${page.title}” and its history? This cannot be undone.`;
    if (!window.confirm(question)) return;

    service
      .deletePage(page.id, page.revision)
      .then(() => {
        setMessage('Page deleted.');
        refresh();
      })
      .catch((error) => setMessage(describeError(error)));
  };

  return { pages, message, create, remove };
}
