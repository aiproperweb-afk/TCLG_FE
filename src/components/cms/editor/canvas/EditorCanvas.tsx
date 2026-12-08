'use client';

import { useEffect, type MouseEvent, type ReactNode } from 'react';
import { buildDocumentCss } from '@/lib/cms/document-css';
import { usePuckState } from '../puck-hooks';
import { ElementResizer } from '../resize/ElementResizer';
import { useEditor } from '../selection/editor-context';
import { pathOf, pickElement } from '../selection/element-targets';
import { useSelectElement } from '../selection/useSelectElement';
import { canvasCss } from './canvas-css';

/** Gives the canvas the site's font variables and remembers its document. */
function useCanvasDocument(canvas: Document | undefined) {
  const { setCanvas } = useEditor();

  useEffect(() => {
    if (!canvas) return;
    canvas.documentElement.classList.add(...document.documentElement.classList);
    setCanvas(canvas);
  }, [canvas, setCanvas]);
}

/** Wraps the Puck canvas: page styles, element selection and element resizing. */
export function EditorCanvas({
  children,
  document: canvas,
}: {
  children: ReactNode;
  document?: Document;
}) {
  const { selection, setSelection } = useEditor();
  const data = usePuckState((state) => state.appState.data);
  const dispatch = usePuckState((state) => state.dispatch);
  const getSelectorForId = usePuckState((state) => state.getSelectorForId);
  const editing = usePuckState((state) => state.appState.ui.previewMode === 'edit');
  const select = useSelectElement();
  useCanvasDocument(canvas);

  const onClick = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target as Element;
    // Links must never leave the editor, in either mode.
    if (target.closest?.('a[href]')) event.preventDefault();
    if (!editing || target.closest?.('[data-cms-resize]')) return;

    const wrapper = target.closest?.('[data-cms-section]');
    if (!wrapper) return setSelection(null);

    const id = wrapper.getAttribute('data-cms-id')!;
    const element = pickElement(target, wrapper);
    select(id, element && pathOf(element, wrapper), target.ownerDocument);

    const itemSelector = getSelectorForId(id);
    if (!itemSelector) return;
    // Applied after Puck's own click handling has run.
    queueMicrotask(() =>
      dispatch({ type: 'setUi', ui: { itemSelector, rightSideBarVisible: true } }),
    );
  };

  return (
    // Enquiry forms must not send anything from inside the editor.
    <div
      onClickCapture={onClick}
      onSubmitCapture={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: buildDocumentCss(data, { revealHidden: editing }) + canvasCss(editing, selection),
        }}
      />
      {children}
      <ElementResizer />
    </div>
  );
}
