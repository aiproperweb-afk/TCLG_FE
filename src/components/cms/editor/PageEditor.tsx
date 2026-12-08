'use client';

import { Puck, type Overrides } from '@puckeditor/core';
import '@puckeditor/core/no-external.css';
import { useState } from 'react';
import styles from '@/styles/admin/editor.module.css';
import { EditorCanvas } from './canvas/EditorCanvas';
import { editorConfig } from './editor-config';
import { VersionHistory } from './history/VersionHistory';
import { InspectorSwitch } from './inspector/ElementInspector';
import { BlockResizeOverlay } from './resize/BlockResizeOverlay';
import { EditorContext, type ElementSelection } from './selection/editor-context';
import { EditorToolbar } from './toolbar/EditorToolbar';
import { PreviewToggle } from './toolbar/PreviewToggle';
import { VIEWPORTS } from './useBreakpoint';
import { usePageEditor } from './usePageEditor';

const OVERRIDES: Partial<Overrides> = {
  iframe: EditorCanvas,
  componentOverlay: BlockResizeOverlay,
  fields: ({ children }) => <InspectorSwitch>{children}</InspectorSwitch>,
  // Saving and publishing live in the toolbar above Puck.
  headerActions: () => <PreviewToggle />,
};

export function PageEditor({ id }: { id: string }) {
  const editor = usePageEditor(id);
  const [selection, setSelection] = useState<ElementSelection | null>(null);
  const [canvas, setCanvas] = useState<Document | null>(null);
  const [grid, setGrid] = useState(0);
  const [history, setHistory] = useState(false);
  const { page, session } = editor;

  if (!page || !session) {
    return (
      <p role="status" className={styles.loading}>
        {editor.message || 'Loading the editor…'}
      </p>
    );
  }

  return (
    <EditorContext.Provider value={{ selection, setSelection, canvas, setCanvas, grid }}>
      <div className={styles.editor}>
        <EditorToolbar
          editor={editor}
          grid={grid}
          onGridChange={setGrid}
          onHistory={() => setHistory(true)}
        />
        <div className={styles.workspace} inert={editor.busy}>
          <Puck
            // A new session (reload, discard, restore) starts the canvas afresh.
            key={session.key}
            config={editorConfig}
            data={session.data}
            height="100%"
            headerTitle={page.title}
            headerPath={page.path.startsWith('/_global/') ? '' : page.path}
            viewports={VIEWPORTS}
            overrides={OVERRIDES}
            onChange={editor.change}
          />
        </div>
        {history && <VersionHistory editor={editor} onClose={() => setHistory(false)} />}
      </div>
    </EditorContext.Provider>
  );
}
