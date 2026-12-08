'use client';

import { useGetPuck } from '@puckeditor/core';
import { useCallback } from 'react';
import { conformContent } from '@/lib/cms/content';
import type { SiteSectionProps } from '@/types/cms.types';
import { findSection } from '../../sections/registry';
import { findBindings } from './element-bindings';
import { useEditor } from './editor-context';
import { childElements, describeElement, elementAt, pathOf, wrapperOf } from './element-targets';

/** Selects an element of a website section by its position on the canvas. */
export function useSelectElement() {
  const { canvas, setSelection } = useEditor();
  const getPuck = useGetPuck();

  return useCallback(
    (nodeId: string, path: string | null, document: Document | null = canvas) => {
      const item = getPuck().getItemById(nodeId);
      const wrapper = document && wrapperOf(document, nodeId);
      const element = path && document ? elementAt(document, nodeId, path) : null;
      if (!item || !wrapper || !element || !path) return setSelection(null);

      const { section, content } = item.props as unknown as SiteSectionProps;
      const definition = findSection(section);
      const shown = definition
        ? conformContent(definition.content, content, definition.optional)
        : content;
      const parent = element.parentElement;

      return setSelection({
        nodeId,
        path,
        summary: describeElement(element),
        bindings: findBindings(element, wrapper, shown),
        parentPath: parent && parent !== wrapper ? pathOf(parent, wrapper) : null,
        children: childElements(element, wrapper),
      });
    },
    [canvas, getPuck, setSelection],
  );
}
