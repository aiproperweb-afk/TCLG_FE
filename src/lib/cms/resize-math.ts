/** The arithmetic behind mouse resizing, kept free of the DOM. */
export const HANDLES = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'] as const;
export type Handle = (typeof HANDLES)[number];

interface Size {
  width: number;
  height: number;
}

export interface ResizeInput {
  handle: Handle;
  start: Size;
  delta: { x: number; y: number };
  lockAspect: boolean;
  min: number;
  maxWidth: number;
  /** Snapping step in pixels; 0 turns it off. */
  grid: number;
}

export interface ResizeResult extends Size {
  horizontal: boolean;
  vertical: boolean;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), Math.max(min, max));

const snap = (value: number, grid: number) => (grid > 0 ? Math.round(value / grid) * grid : value);

const MAX_HEIGHT = 4000;

export function computeResize(input: ResizeInput): ResizeResult {
  const { handle, start, delta, lockAspect, min, maxWidth, grid } = input;
  const horizontal = handle.includes('e') || handle.includes('w');
  const vertical = handle.includes('n') || handle.includes('s');
  const directionX = handle.includes('w') ? -1 : 1;
  const directionY = handle.includes('n') ? -1 : 1;

  let width = horizontal ? snap(start.width + delta.x * directionX, grid) : start.width;
  let height = vertical ? snap(start.height + delta.y * directionY, grid) : start.height;
  width = clamp(width, min, maxWidth);
  height = clamp(height, min, MAX_HEIGHT);

  if (lockAspect && start.width > 0 && start.height > 0) {
    const ratio = start.width / start.height;
    // The width leads unless only the height is being dragged.
    if (!horizontal) width = Math.min(height * ratio, maxWidth);
    height = width / ratio;
  }

  return {
    width: Math.round(width),
    height: Math.round(height),
    horizontal: horizontal || lockAspect,
    vertical: vertical || lockAspect,
  };
}
