/** Single-element blocks: heading, text, rich text, list, icon, button, image, spacer and divider. */
import { ArrowUpRight, Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { buttonClasses } from '@/components/ui/Button';
import { iconFor } from '@/lib/cms/icons';
import { resolveAsset } from '@/lib/cms/values';
import { cn } from '@/lib/utils';
import styles from '@/styles/cms/blocks.module.css';
import type { BlockProps } from './containers';

/** Text props become React nodes while they are being edited inline. */
type Text = ReactNode;

interface HeadingBlockProps extends BlockProps {
  text: Text;
  level?: '1' | '2' | '3' | '4';
}

export function HeadingBlock({ id, puck: { dragRef: attach }, text, level = '2' }: HeadingBlockProps) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4';
  return (
    <Tag ref={attach} data-cms-id={id} className={styles[Tag]}>
      {text}
    </Tag>
  );
}

export function TextBlock({ id, puck: { dragRef: attach }, text }: BlockProps & { text: Text }) {
  return (
    <p ref={attach} data-cms-id={id} className={styles.text}>
      {text}
    </p>
  );
}

/** Formatted text. Puck turns the stored (server-sanitised) HTML into React elements. */
export function RichTextBlock({ id, puck: { dragRef: attach }, text }: BlockProps & { text: Text }) {
  return (
    <div ref={attach} data-cms-id={id} className={styles.richText}>
      {text}
    </div>
  );
}

interface ListBlockProps extends BlockProps {
  items?: { text: string }[];
  marker?: 'bullet' | 'number' | 'check';
}

export function ListBlock({ id, puck: { dragRef: attach }, items = [], marker = 'bullet' }: ListBlockProps) {
  const Tag = marker === 'number' ? 'ol' : 'ul';
  return (
    <Tag ref={attach} data-cms-id={id} className={styles.list}>
      {items.map((item, index) => (
        <li key={index} className={styles.listItem}>
          {marker === 'number' && <span className={styles.marker}>{index + 1}.</span>}
          {marker === 'bullet' && <span className={styles.bullet} aria-hidden="true" />}
          {marker === 'check' && <Check className={cn(styles.marker, 'mt-[0.2em] size-[1.1em]')} aria-hidden="true" />}
          <span>{item.text}</span>
        </li>
      ))}
    </Tag>
  );
}

interface IconBlockProps extends BlockProps {
  name: string;
  label?: string;
}

export function IconBlock({ id, puck: { dragRef: attach }, name, label }: IconBlockProps) {
  const Icon = iconFor(name);
  return (
    <span
      ref={attach}
      data-cms-id={id}
      className={styles.icon}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <Icon strokeWidth={1.75} />
    </span>
  );
}

interface ButtonBlockProps extends BlockProps {
  label: Text;
  href?: string;
  variant?: 'primary' | 'light' | 'outline' | 'dark' | 'link';
  size?: 'sm' | 'md' | 'lg';
  newTab?: boolean;
}

export function ButtonBlock({
  id,
  puck: { dragRef: attach, isEditing },
  label,
  href,
  variant = 'primary',
  size = 'md',
  newTab,
}: ButtonBlockProps) {
  const className =
    variant === 'link'
      ? styles.linkButton
      : variant === 'dark'
        ? cn(buttonClasses({ size }), 'bg-night text-white hover:bg-ink')
        : buttonClasses({ variant, size });
  const inner = (
    <>
      {label}
      {variant === 'link' && <ArrowUpRight className="size-4" aria-hidden="true" />}
    </>
  );

  return (
    <div ref={attach} data-cms-id={id} className={styles.buttonRow}>
      {href && !isEditing ? (
        <Link
          href={href}
          className={className}
          {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {inner}
        </Link>
      ) : (
        <span className={className}>{inner}</span>
      )}
    </div>
  );
}

interface ImageBlockProps extends BlockProps {
  src: string;
  alt?: string;
  href?: string;
}

export function ImageBlock({ id, puck: { dragRef: attach, isEditing }, src, alt = '', href }: ImageBlockProps) {
  const picture = src ? (
    <Image quality={90}
      src={resolveAsset(src)}
      alt={alt}
      width={1600}
      height={900}
      sizes="(max-width: 1296px) 100vw, 1296px"
      className={styles.image}
    />
  ) : (
    isEditing && <span className={styles.placeholder}>Choose an image in the panel</span>
  );

  return (
    <figure ref={attach} data-cms-id={id} className={styles.figure}>
      {href && !isEditing ? (
        <Link href={href} className={styles.imageLink}>
          {picture}
        </Link>
      ) : (
        picture
      )}
    </figure>
  );
}

export function SpacerBlock({ id, puck: { dragRef: attach } }: BlockProps) {
  return <div ref={attach} data-cms-id={id} className={styles.spacer} aria-hidden="true" />;
}

export function DividerBlock({ id, puck: { dragRef: attach } }: BlockProps) {
  return <hr ref={attach} data-cms-id={id} className={styles.divider} />;
}
