'use client';

import { HANDLES, type Handle } from '@/lib/cms/resize-math';
import { useResizeGesture, type ResizedValues, type ResizeTarget } from './useResizeGesture';

interface ResizeHandlesProps {
  findTarget: (handle: HTMLElement) => ResizeTarget | null;
  onCommit: (values: ResizedValues) => void;
}

const POSITIONS: Record<Handle, [string, string]> = {
  n: ['50%', '0%'],
  s: ['50%', '100%'],
  e: ['100%', '50%'],
  w: ['0%', '50%'],
  ne: ['100%', '0%'],
  nw: ['0%', '0%'],
  se: ['100%', '100%'],
  sw: ['0%', '100%'],
};

/**
 * Eight drag handles around the parent box. Styled inline because they are drawn
 * inside the canvas, which is a separate document.
 */
export function ResizeHandles({ findTarget, onCommit }: ResizeHandlesProps) {
  const { size, start, move, finish } = useResizeGesture(findTarget, onCommit);

  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 20 }}>
      {HANDLES.map((handle) => (
        <button
          key={handle}
          type="button"
          data-puck-overlay-portal
          data-cms-resize={handle}
          aria-label={`Resize ${handle}`}
          style={{
            position: 'absolute',
            left: POSITIONS[handle][0],
            top: POSITIONS[handle][1],
            width: 12,
            height: 12,
            padding: 0,
            transform: 'translate(-50%, -50%)',
            border: '2px solid #2563eb',
            borderRadius: '50%',
            background: '#fff',
            cursor: `${handle}-resize`,
            touchAction: 'none',
            pointerEvents: 'auto',
          }}
          onPointerDown={(event) => start(event, handle)}
          onPointerMove={move}
          onPointerUp={(event) => finish(event, true)}
          onPointerCancel={(event) => finish(event, false)}
          onLostPointerCapture={(event) => finish(event, false)}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
          }}
        />
      ))}
      {size && (
        <output
          style={{
            position: 'absolute',
            top: 8,
            left: 8,
            padding: '2px 8px',
            borderRadius: 4,
            background: '#1d4ed8',
            color: '#fff',
            font: '12px/1.4 system-ui',
          }}
        >
          {size.width} × {size.height}
        </output>
      )}
    </div>
  );
}
