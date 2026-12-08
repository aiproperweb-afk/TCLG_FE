import Link from 'next/link';
import { ROUTES } from '@/constants/routes';
import styles from '@/styles/admin/admin.module.css';
import type { PageSummary } from '@/types/cms.types';

interface PageRowProps {
  page: PageSummary;
  onDelete: (page: PageSummary) => void;
}

const status = (page: PageSummary): { label: string; tone: string } => {
  if (page.isPublished) {
    return page.hasDraft
      ? { label: 'Published · unpublished changes', tone: 'changed' }
      : { label: `Published${page.publishedVersion ? ` · v${page.publishedVersion}` : ''}`, tone: 'live' };
  }
  if (page.hasDraft) return { label: 'Draft', tone: 'draft' };
  return page.kind === 'catalog' ? { label: 'Built-in design', tone: 'builtin' } : { label: 'Empty', tone: 'draft' };
};

const formatDate = (iso: string | null) =>
  iso ? new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso)) : '—';

export function PageRow({ page, onDelete }: PageRowProps) {
  const isGlobal = page.path.startsWith('/_global/');
  const live = !isGlobal && (page.kind === 'catalog' || page.isPublished);
  const { label, tone } = status(page);

  return (
    <tr>
      <td>{page.title}</td>
      <td>
        <code>{isGlobal ? 'Every page' : page.path}</code>
      </td>
      <td>
        <span className={styles.status} data-tone={tone}>
          {label}
        </span>
      </td>
      <td>{formatDate(page.updatedAt)}</td>
      <td className={styles.row}>
        <Link href={ROUTES.admin.editPage(page.id)} className={styles.primary}>
          Edit
        </Link>
        {live && (
          <a href={page.path} target="_blank" rel="noopener noreferrer" className={styles.button}>
            View live
          </a>
        )}
        {page.kind === 'custom' && (
          <button type="button" className={styles.danger} onClick={() => onDelete(page)}>
            Delete
          </button>
        )}
      </td>
    </tr>
  );
}
