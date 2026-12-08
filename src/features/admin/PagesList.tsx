'use client';

import styles from '@/styles/admin/admin.module.css';
import { NewPageForm } from './NewPageForm';
import { PageRow } from './PageRow';
import { usePages } from './usePages';

export function PagesList() {
  const { pages, message, remove, create } = usePages();
  const groups = [...new Set(pages?.map((page) => page.group))];

  return (
    <div className={styles.page}>
      <h1>Pages</h1>
      <p>
        Built-in pages keep their current design until you publish changes. New pages appear at the
        address you choose.
      </p>
      <NewPageForm onCreate={create} />
      <p role="status" className={styles.message}>
        {message || (!pages && 'Loading pages…')}
      </p>
      {groups.map((group) => (
        <section key={group} aria-label={group}>
          <h2>{group}</h2>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Page</th>
                <th>Address</th>
                <th>Status</th>
                <th>Last modified</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pages
                ?.filter((page) => page.group === group)
                .map((page) => (
                  <PageRow key={page.id} page={page} onDelete={remove} />
                ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}
