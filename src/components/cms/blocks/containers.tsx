/** Blocks that hold other blocks. Each root is the element Puck drags (no wrappers). */
import type { SlotComponent } from '@puckeditor/core';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import styles from '@/styles/cms/blocks.module.css';

export interface BlockProps {
  id: string;
  puck: { dragRef: ((element: Element | null) => void) | null; isEditing?: boolean };
}

interface SectionBlockProps extends BlockProps {
  content: SlotComponent;
  tone?: 'white' | 'sand' | 'mist' | 'plum' | 'night' | 'brand';
  width?: 'container' | 'wide' | 'narrow' | 'full';
  anchor?: string;
}

export function SectionBlock({
  id,
  puck: { dragRef: attach },
  content: Content,
  tone = 'white',
  width = 'container',
  anchor,
}: SectionBlockProps) {
  return (
    <section ref={attach} id={anchor || undefined} data-cms-id={id} className={styles[tone] ?? styles.white}>
      <div className={styles[width] ?? styles.container}>
        <Content className={styles.stack} />
      </div>
    </section>
  );
}

export function GridBlock({
  id,
  puck: { dragRef: attach },
  content: Content,
}: BlockProps & { content: SlotComponent }) {
  return (
    <div ref={attach} data-cms-id={id} className={styles.gridOuter}>
      <Content className={styles.grid} />
    </div>
  );
}

interface FlexBlockProps extends BlockProps {
  content: SlotComponent;
  direction?: 'row' | 'column';
  align?: 'stretch' | 'flex-start' | 'center' | 'flex-end';
  justify?: 'flex-start' | 'center' | 'flex-end' | 'space-between';
  wrap?: 'wrap' | 'nowrap';
}

/** A row or column of blocks. Editors can still override everything per breakpoint. */
export function FlexBlock({
  id,
  puck: { dragRef: attach },
  content: Content,
  direction = 'row',
  align = 'stretch',
  justify = 'flex-start',
  wrap = 'wrap',
}: FlexBlockProps) {
  // Passed as variables so the stylesheet can still stack the row on phones.
  const style = {
    '--flex-direction': direction,
    '--flex-align': align,
    '--flex-justify': justify,
    '--flex-wrap': wrap,
  } as CSSProperties;
  return (
    <div ref={attach} data-cms-id={id} className={styles.flexOuter}>
      <Content className={styles.flex} style={style} />
    </div>
  );
}

interface CardBlockProps extends BlockProps {
  content: SlotComponent;
  variant?: 'elevated' | 'tinted' | 'outlined' | 'flat' | 'dark';
  href?: string;
}

export function CardBlock({
  id,
  puck: { dragRef: attach, isEditing },
  content: Content,
  variant = 'elevated',
  href,
}: CardBlockProps) {
  const className = styles[variant] ?? styles.elevated;
  // While editing, a card is never a link, so clicking it cannot navigate away.
  if (href && !isEditing) {
    return (
      <Link href={href} data-cms-id={id} className={className}>
        <Content className={styles.stack} />
      </Link>
    );
  }
  return (
    <div ref={attach} data-cms-id={id} className={className}>
      <Content className={styles.stack} />
    </div>
  );
}
