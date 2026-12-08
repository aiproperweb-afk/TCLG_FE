'use client';

import { createUsePuck, useGetPuck } from '@puckeditor/core';
import { useCallback } from 'react';
import type { CmsNodeProps } from '@/types/cms.types';

/** Subscribes to one part of Puck's state, so components re-render only when it changes. */
export const usePuckState = createUsePuck();

/** Replaces the props of one block, as a single undoable change. */
export function useUpdateBlock() {
  const getPuck = useGetPuck();

  return useCallback(
    (id: string, update: (props: CmsNodeProps) => CmsNodeProps) => {
      const puck = getPuck();
      const item = puck.getItemById(id);
      const selector = puck.getSelectorForId(id);
      if (!item || !selector) return;

      puck.dispatch({
        type: 'replace',
        destinationIndex: selector.index,
        destinationZone: selector.zone,
        data: { ...item, props: update(item.props as CmsNodeProps) },
      });
    },
    [getPuck],
  );
}
