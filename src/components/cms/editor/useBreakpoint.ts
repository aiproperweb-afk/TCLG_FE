'use client';

import type { Breakpoint } from '@/types/cms.types';
import { usePuckState } from './puck-hooks';

export const BREAKPOINTS: Breakpoint[] = ['desktop', 'tablet', 'mobile'];
export const BREAKPOINT_WIDTHS: Record<Breakpoint, number> = {
  desktop: 1280,
  tablet: 768,
  mobile: 390,
};

export const VIEWPORTS = [
  { width: BREAKPOINT_WIDTHS.mobile, label: 'Mobile', icon: 'Smartphone' as const },
  { width: BREAKPOINT_WIDTHS.tablet, label: 'Tablet', icon: 'Tablet' as const },
  { width: BREAKPOINT_WIDTHS.desktop, label: 'Desktop', icon: 'Monitor' as const },
];

export const breakpointForWidth = (width: number | string): Breakpoint => {
  if (typeof width !== 'number' || width >= 1024) return 'desktop';
  return width >= 640 ? 'tablet' : 'mobile';
};

/** The breakpoint shown in the canvas, and a way to switch it. */
export function useBreakpoint() {
  const width = usePuckState((state) => state.appState.ui.viewports.current.width);
  const dispatch = usePuckState((state) => state.dispatch);

  const show = (next: number) =>
    dispatch({
      type: 'setUi',
      ui: (ui) => ({
        viewports: { ...ui.viewports, current: { width: next, height: 'auto' } },
      }),
    });

  return { breakpoint: breakpointForWidth(width), show };
}
