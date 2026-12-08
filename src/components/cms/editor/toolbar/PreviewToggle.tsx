'use client';

import styles from '@/styles/admin/editor.module.css';
import { usePuckState } from '../puck-hooks';
import { useEditor } from '../selection/editor-context';

/** Switches between editing and trying the page out (carousels, menus, accordions). */
export function PreviewToggle() {
  const { setSelection } = useEditor();
  const mode = usePuckState((state) => state.appState.ui.previewMode);
  const dispatch = usePuckState((state) => state.dispatch);
  const previewing = mode === 'interactive';

  return (
    <button
      type="button"
      className={styles.preview}
      aria-pressed={previewing}
      onClick={() => {
        setSelection(null);
        dispatch({
          type: 'setUi',
          ui: { previewMode: previewing ? 'edit' : 'interactive', itemSelector: null },
        });
      }}
    >
      {previewing ? 'Back to editing' : 'Preview'}
    </button>
  );
}
