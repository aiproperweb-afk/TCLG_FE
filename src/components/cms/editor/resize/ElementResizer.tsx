'use client';

import { useEffect, useState } from 'react';
import type { SiteSectionProps, StyleSet } from '@/types/cms.types';
import { usePuckState, useUpdateBlock } from '../puck-hooks';
import { useEditor, type ElementSelection } from '../selection/editor-context';
import { elementAt } from '../selection/element-targets';
import { breakpointForWidth } from '../useBreakpoint';
import { ResizeHandles } from './ResizeHandles';
import type { ResizedValues } from './useResizeGesture';

type Box = { top: number; left: number; width: number; height: number };

/** Follows an element as the page scrolls, reflows or is redrawn. */
function useElementBox(canvas: Document | null, selection: ElementSelection | null) {
  const [box, setBox] = useState<Box | null>(null);

  useEffect(() => {
    const view = canvas?.defaultView;
    if (!canvas || !view || !selection) return;
    let frame = 0;

    const follow = () => {
      const rect = elementAt(canvas, selection.nodeId, selection.path)?.getBoundingClientRect();
      setBox((previous) => {
        if (!rect) return null;
        const { top, left, width, height } = rect;
        const same =
          previous?.top === top &&
          previous.left === left &&
          previous.width === width &&
          previous.height === height;
        return same ? previous : { top, left, width, height };
      });
      frame = view.requestAnimationFrame(follow);
    };
    follow();
    return () => view.cancelAnimationFrame(frame);
  }, [canvas, selection]);

  return selection ? box : null;
}

/** Resize handles around the element selected inside a website section. */
export function ElementResizer() {
  const { canvas, selection } = useEditor();
  const update = useUpdateBlock();
  const width = usePuckState((state) => state.appState.ui.viewports.current.width);
  const editing = usePuckState((state) => state.appState.ui.previewMode === 'edit');
  const selectedId = usePuckState((state) => state.selectedItem?.props.id);
  const active = editing && selection && selectedId === selection.nodeId ? selection : null;
  const box = useElementBox(canvas, active);

  if (!active || !box) return null;

  const findTarget = () => {
    const element = canvas && elementAt(canvas, active.nodeId, active.path);
    if (!element) return null;
    const isImage = element.localName === 'img';
    return {
      element: element as HTMLElement,
      heightProperty: 'height' as const,
      lockAspect: isImage,
    };
  };

  const commit = (values: ResizedValues) => {
    const breakpoint = breakpointForWidth(width);
    update(active.nodeId, (props) => {
      const { elements = {} } = props as unknown as SiteSectionProps;
      const style: StyleSet = elements[active.path] ?? {};
      return {
        ...props,
        elements: {
          ...elements,
          [active.path]: { ...style, [breakpoint]: { ...style[breakpoint], ...values } },
        },
      };
    });
  };

  return (
    <div style={{ position: 'fixed', ...box, pointerEvents: 'none', zIndex: 2147483000 }}>
      <ResizeHandles findTarget={findTarget} onCommit={commit} />
    </div>
  );
}
