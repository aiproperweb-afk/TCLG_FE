/** Editor-only styles added to the canvas document. */
import { elementSelector } from '@/lib/cms/document-css';
import type { ElementSelection } from '../selection/editor-context';

const ALWAYS = `
html{scrollbar-width:thin!important}
[data-motion],[data-intro],[data-hands]{visibility:visible!important}
[data-cms-section="layout.header"]{min-height:120px}
`;

/*
 * Puck switches off pointer events below every draggable block. Elements inside
 * website sections need them back, so a click reaches the element itself.
 * Decoration stays click-through.
 */
const EDITING = `
[data-puck-entry]:not([data-puck-dragging]) [data-puck-component][data-cms-section] *{pointer-events:auto}
[data-puck-entry]:not([data-puck-dragging]) [data-puck-component][data-cms-section] [aria-hidden="true"]{pointer-events:none}
[data-cms-section] *:hover:not(:has(*:hover)){outline:1px dashed #2563eb;outline-offset:-1px}
`;

export const canvasCss = (editing: boolean, selection: ElementSelection | null) => {
  if (!editing) return ALWAYS;
  const selected = selection && elementSelector(selection.nodeId, selection.path);
  const highlight = selected
    ? `${selected}{outline:2px solid #2563eb!important;outline-offset:2px!important}`
    : '';
  return ALWAYS + EDITING + highlight;
};
