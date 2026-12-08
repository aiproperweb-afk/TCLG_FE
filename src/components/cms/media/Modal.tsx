'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import styles from '@/styles/admin/admin.module.css';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** A native modal dialog: focus is trapped and Escape closes it. */
export function Modal({ title, onClose, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  return (
    <dialog ref={dialog} className={styles.modal} aria-label={title} onClose={onClose}>
      <header className={styles.modalHeader}>
        <h2>{title}</h2>
        <button type="button" className={styles.button} onClick={() => dialog.current?.close()}>
          Close
        </button>
      </header>
      <div className={styles.modalBody}>{children}</div>
    </dialog>
  );
}
