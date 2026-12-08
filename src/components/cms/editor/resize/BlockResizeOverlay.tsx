'use client';

import type { ReactNode } from 'react';
import type { CmsNodeProps, StyleSet } from '@/types/cms.types';
import { usePuckState, useUpdateBlock } from '../puck-hooks';
import { useEditor } from '../selection/editor-context';
import { wrapperOf } from '../selection/element-targets';
import { breakpointForWidth } from '../useBreakpoint';
import { ResizeHandles } from './ResizeHandles';
import type { ResizedValues } from './useResizeGesture';

const CONTAINERS = new Set(['Section', 'Grid', 'Card', 'SiteSection']);

interface OverlayProps {
  children: ReactNode;
  isSelected: boolean;
  componentId: string;
  componentType: string;
}

/** Adds resize handles to the selected block. */
export function BlockResizeOverlay({
  children,
  isSelected,
  componentId,
  componentType,
}: OverlayProps) {
  const { canvas, selection } = useEditor();
  const update = useUpdateBlock();
  const width = usePuckState((state) => state.appState.ui.viewports.current.width);
  const editing = usePuckState((state) => state.appState.ui.previewMode === 'edit');
  // While an element inside the section is selected, its own handles are shown instead.
  const show = isSelected && editing && selection?.nodeId !== componentId;

  const findTarget = () => {
    const wrapper = canvas && wrapperOf(canvas, componentId);
    const element = componentType === 'SiteSection' ? wrapper?.firstElementChild : wrapper;
    if (!element) return null;
    return {
      element: element as HTMLElement,
      heightProperty: CONTAINERS.has(componentType) ? ('min-height' as const) : ('height' as const),
      lockAspect: componentType === 'Image',
    };
  };

  const commit = (values: ResizedValues) => {
    const breakpoint = breakpointForWidth(width);
    update(componentId, (props: CmsNodeProps) => {
      const style = (props.style ?? {}) as StyleSet;
      return { ...props, style: { ...style, [breakpoint]: { ...style[breakpoint], ...values } } };
    });
  };

  return (
    <>
      {children}
      {show && <ResizeHandles findTarget={findTarget} onCommit={commit} />}
    </>
  );
}
