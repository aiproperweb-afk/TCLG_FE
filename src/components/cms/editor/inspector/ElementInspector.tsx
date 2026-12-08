'use client';

import type { ReactNode } from 'react';
import { conformContent } from '@/lib/cms/content';
import styles from '@/styles/admin/editor.module.css';
import type { SiteSectionProps, StyleSet } from '@/types/cms.types';
import { findSection } from '../../sections/registry';
import { StyleEditor } from '../fields/StyleEditor';
import { usePuckState, useUpdateBlock } from '../puck-hooks';
import { commonItemPath } from '../selection/element-bindings';
import { useEditor, type ElementSelection } from '../selection/editor-context';
import { BindingFields } from './BindingFields';
import { ElementNavigation } from './ElementNavigation';
import { ListItemActions } from './ListItemActions';

function ElementPanel({
  selection,
  props,
}: {
  selection: ElementSelection;
  props: SiteSectionProps;
}) {
  const update = useUpdateBlock();
  const definition = findSection(props.section);
  if (!definition) return null;

  const content = conformContent(definition.content, props.content, definition.optional);
  const itemPath = commonItemPath(selection.bindings);
  const style = props.elements?.[selection.path];

  const setStyle = (next: StyleSet) =>
    update(selection.nodeId, (current) => ({
      ...current,
      elements: { ...(current.elements as object), [selection.path]: next },
    }));

  return (
    <div className={styles.inspector}>
      <ElementNavigation selection={selection} sectionLabel={definition.label} />
      {itemPath && (
        <ListItemActions
          selection={selection}
          props={props}
          content={content}
          itemPath={itemPath}
        />
      )}
      <h3>Content</h3>
      <BindingFields
        bindings={selection.bindings}
        content={content}
        onChange={(next) => update(selection.nodeId, (current) => ({ ...current, content: next }))}
      />
      <h3>Style of this element</h3>
      <StyleEditor value={style} onChange={setStyle} />
    </div>
  );
}

/** Replaces the section's fields with an element's settings while one is selected. */
export function InspectorSwitch({ children }: { children: ReactNode }) {
  const { selection } = useEditor();
  const item = usePuckState((state) => state.selectedItem);

  if (!selection || item?.props.id !== selection.nodeId) return children;
  return (
    <ElementPanel
      // A new element starts with fresh inputs.
      key={`${selection.nodeId}:${selection.path}`}
      selection={selection}
      props={item.props as unknown as SiteSectionProps}
    />
  );
}
