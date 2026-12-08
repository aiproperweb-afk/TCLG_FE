'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { computeResize, type Handle, type ResizeResult } from '@/lib/cms/resize-math';
import { useEditor } from '../selection/editor-context';

export interface ResizeTarget {
  element: HTMLElement;
  /** Containers grow with their content, so their height is stored as a minimum. */
  heightProperty: 'height' | 'min-height';
  lockAspect: boolean;
}

export interface ResizedValues {
  width?: string;
  height?: string;
}

interface Gesture extends ResizeTarget {
  pointer: number;
  handle: Handle;
  x: number;
  y: number;
  scale: number;
  start: { width: number; height: number };
  maxWidth: number;
  previousCss: string;
  result?: ResizeResult;
}

const MIN_SIZE = 16;

/** Pointer-driven resizing: a live preview while dragging, one change on release. */
export function useResizeGesture(
  findTarget: (handle: HTMLElement) => ResizeTarget | null,
  onCommit: (values: ResizedValues) => void,
) {
  const { grid } = useEditor();
  const gesture = useRef<Gesture | null>(null);
  const [size, setSize] = useState<ResizeResult | null>(null);

  useEffect(
    () => () => {
      if (gesture.current) gesture.current.element.style.cssText = gesture.current.previousCss;
    },
    [],
  );

  const start = (event: PointerEvent<HTMLElement>, handle: Handle) => {
    if (event.button !== 0) return;
    const control = event.currentTarget;
    const target = findTarget(control);
    if (!target) return;
    event.preventDefault();
    event.stopPropagation();

    const { offsetWidth: width, offsetHeight: height, parentElement } = target.element;
    gesture.current = {
      ...target,
      pointer: event.pointerId,
      handle,
      x: event.clientX,
      y: event.clientY,
      // The canvas may be zoomed; pointer distances are converted to page pixels.
      scale: control.getBoundingClientRect().width / (control.offsetWidth || 1) || 1,
      start: { width, height },
      maxWidth: parentElement?.clientWidth || 4000,
      previousCss: target.element.style.cssText,
    };
    control.setPointerCapture(event.pointerId);
  };

  const move = (event: PointerEvent<HTMLElement>) => {
    const current = gesture.current;
    if (!current || current.pointer !== event.pointerId) return;
    event.stopPropagation();

    const result = computeResize({
      handle: current.handle,
      start: current.start,
      delta: {
        x: (event.clientX - current.x) / current.scale,
        y: (event.clientY - current.y) / current.scale,
      },
      // Images keep their shape from a corner handle; edge handles resize freely.
      lockAspect: event.shiftKey || (current.lockAspect && current.handle.length === 2),
      min: MIN_SIZE,
      maxWidth: current.maxWidth,
      grid,
    });
    // Saved styles use !important, so the preview must too.
    const { style } = current.element;
    if (result.horizontal) style.setProperty('width', `${result.width}px`, 'important');
    if (result.vertical) {
      style.setProperty(current.heightProperty, `${result.height}px`, 'important');
    }
    current.result = result;
    setSize(result);
  };

  const finish = (event: PointerEvent<HTMLElement>, apply: boolean) => {
    const current = gesture.current;
    if (!current || current.pointer !== event.pointerId) return;
    gesture.current = null;
    current.element.style.cssText = current.previousCss;
    setSize(null);
    event.stopPropagation();

    const { result } = current;
    if (!apply || !result) return;
    onCommit({
      ...(result.horizontal ? { width: `${result.width}px` } : {}),
      ...(result.vertical
        ? {
            [current.heightProperty === 'height' ? 'height' : 'minHeight']: `${result.height}px`,
          }
        : {}),
    });
  };

  return { size, start, move, finish };
}
