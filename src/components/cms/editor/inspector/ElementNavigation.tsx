'use client';

import styles from '@/styles/admin/editor.module.css';
import { useEditor, type ElementSelection } from '../selection/editor-context';
import { useSelectElement } from '../selection/useSelectElement';

interface ElementNavigationProps {
  selection: ElementSelection;
  sectionLabel: string;
}

/** Moves between the selected element, its parent, its children and its section. */
export function ElementNavigation({ selection, sectionLabel }: ElementNavigationProps) {
  const { setSelection } = useEditor();
  const select = useSelectElement();

  return (
    <nav aria-label="Elements" className={styles.navigation}>
      <div className={styles.row}>
        <button type="button" className={styles.button} onClick={() => setSelection(null)}>
          ← {sectionLabel} settings
        </button>
        <button
          type="button"
          className={styles.button}
          disabled={!selection.parentPath}
          onClick={() => select(selection.nodeId, selection.parentPath)}
        >
          Select parent
        </button>
      </div>
      <h2 data-testid="selected-element">{selection.summary}</h2>
      {selection.children.length > 0 && (
        <details>
          <summary>Elements inside ({selection.children.length})</summary>
          <ul>
            {selection.children.map((child) => (
              <li key={child.path}>
                <button type="button" onClick={() => select(selection.nodeId, child.path)}>
                  {child.summary}
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
    </nav>
  );
}
