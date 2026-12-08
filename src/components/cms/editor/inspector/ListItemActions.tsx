'use client';

import { getAtPath, setAtPath, type ContentPath } from '@/lib/cms/content';
import {
  applyListAction,
  moveElementStyles,
  positionsAfter,
  type ListAction,
} from '@/lib/cms/list-items';
import { fieldLabel } from '@/lib/cms/labels';
import styles from '@/styles/admin/editor.module.css';
import type { SiteSectionProps } from '@/types/cms.types';
import { useUpdateBlock } from '../puck-hooks';
import { useEditor, type ElementSelection } from '../selection/editor-context';
import { elementAt, pathOf, wrapperOf } from '../selection/element-targets';
import { useSelectElement } from '../selection/useSelectElement';

interface ListItemActionsProps {
  selection: ElementSelection;
  props: SiteSectionProps;
  content: SiteSectionProps['content'];
  itemPath: ContentPath;
}

/** The element drawn for the list item: the ancestor sitting among `length` siblings. */
const findItemElement = (
  canvas: Document,
  selection: ElementSelection,
  index: number,
  length: number,
) => {
  const wrapper = wrapperOf(canvas, selection.nodeId);
  let node = elementAt(canvas, selection.nodeId, selection.path);

  while (wrapper && node && node !== wrapper) {
    const siblings = node.parentElement?.children;
    if (siblings?.length === length && siblings[index] === node) {
      return { wrapper, item: node, list: node.parentElement! };
    }
    node = node.parentElement;
  }
  return null;
};

export function ListItemActions({ selection, props, content, itemPath }: ListItemActionsProps) {
  const { canvas, setSelection } = useEditor();
  const update = useUpdateBlock();
  const select = useSelectElement();
  const listContentPath = itemPath.slice(0, -1);
  const index = itemPath[itemPath.length - 1] as number;
  const items = getAtPath(content, listContentPath);
  if (!Array.isArray(items) || index >= items.length) return null;

  const run = (action: ListAction) => {
    const place = positionsAfter(action, index, items.length);
    const found = canvas && findItemElement(canvas, selection, index, items.length);
    const listPath = found && pathOf(found.list, found.wrapper);
    const nextContent = setAtPath(content, listContentPath, applyListAction(items, action, index));

    update(selection.nodeId, (current) => ({
      ...current,
      content: nextContent,
      elements: listPath
        ? moveElementStyles(props.elements ?? {}, listPath, place)
        : (props.elements ?? {}),
    }));

    setSelection(null);
    const next = action === 'delete' ? null : place(index).at(-1);
    if (found && listPath && next !== null && next !== undefined) {
      const path = `${listPath}>${found.item.localName}:${next}`;
      // Selected once the canvas has drawn the new order.
      window.setTimeout(() => select(selection.nodeId, path), 150);
    }
  };

  return (
    <fieldset className={styles.group}>
      <legend>
        {fieldLabel(String(listContentPath.at(-1) ?? 'item'))}: item {index + 1} of {items.length}
      </legend>
      <div className={styles.row}>
        <button type="button" className={styles.button} onClick={() => run('duplicate')}>
          Duplicate
        </button>
        <button
          type="button"
          className={styles.button}
          disabled={index === 0}
          onClick={() => run('up')}
        >
          Move earlier
        </button>
        <button
          type="button"
          className={styles.button}
          disabled={index === items.length - 1}
          onClick={() => run('down')}
        >
          Move later
        </button>
        <button
          type="button"
          className={styles.danger}
          disabled={items.length === 1}
          onClick={() => run('delete')}
        >
          Delete
        </button>
      </div>
    </fieldset>
  );
}
