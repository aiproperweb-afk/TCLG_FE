/**
 * Duplicating, moving and removing items of a list inside section content, keeping
 * element styles attached to the item they were set on.
 */
import type { StyleSet } from '@/types/cms.types';

export type ListAction = 'duplicate' | 'delete' | 'up' | 'down';

/** For each old position, the positions the item occupies afterwards. */
export const positionsAfter = (action: ListAction, index: number, length: number) => {
  return (old: number): number[] => {
    if (old >= length) return [old];
    if (action === 'duplicate') {
      if (old === index) return [old, old + 1];
      return [old > index ? old + 1 : old];
    }
    if (action === 'delete') {
      if (old === index) return [];
      return [old > index ? old - 1 : old];
    }
    const other = action === 'up' ? index - 1 : index + 1;
    if (old === index) return [other];
    return [old === other ? index : old];
  };
};

export const applyListAction = <T>(items: T[], action: ListAction, index: number): T[] => {
  const place = positionsAfter(action, index, items.length);
  const result: T[] = [];
  items.forEach((item, old) => {
    for (const next of place(old)) result[next] = item;
  });
  return JSON.parse(JSON.stringify(result)) as T[];
};

/**
 * Moves element styles with their items. `listPath` is the element holding the
 * items, e.g. "section:0>div:0>ul:1".
 */
export const moveElementStyles = (
  elements: Record<string, StyleSet>,
  listPath: string,
  place: (old: number) => number[],
) => {
  const prefix = `${listPath}>`;
  return Object.fromEntries(
    Object.entries(elements).flatMap(([path, style]) => {
      if (!path.startsWith(prefix)) return [[path, style]];

      const [step, ...rest] = path.slice(prefix.length).split('>');
      const [tag, index] = step.split(':');
      return place(Number(index)).map((next) => [
        `${prefix}${[`${tag}:${next}`, ...rest].join('>')}`,
        style,
      ]);
    }),
  ) as Record<string, StyleSet>;
};
