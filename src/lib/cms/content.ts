/**
 * Helpers for the editable content of site sections. A section's default content
 * is also its shape: stored values that no longer fit are replaced by defaults, so
 * an old or incomplete document can never break a page.
 */
import { resolveAsset } from './values';

type Plain = Record<string, unknown>;

export const ASSET_KEYS = new Set(['src', 'image', 'logo', 'poster']);

/** Design measurements and identifiers. They travel with the content but are not edited. */
export const FIXED_KEYS = new Set([
  'afterSection',
  'align',
  'area',
  'compact',
  'id',
  'inline',
  'layout',
  'meta',
  'menu',
  'pixels',
  'slug',
  'spacing',
  'tone',
  'variant',
  'width',
  'height',
  'columns',
]);

export const isPlainObject = (value: unknown): value is Plain =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

export const cloneJson = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

/** One shape covering every item of a list; keys some items lack stay optional. */
export const itemShape = (items: unknown[]) => {
  if (!items.every(isPlainObject)) return { sample: items[0], optional: new Set<string>() };

  const sample: Plain = Object.assign({}, ...[...items].reverse());
  const optional = new Set(
    Object.keys(sample).filter((key) => items.some((item) => !(key in (item as Plain)))),
  );
  return { sample: sample as unknown, optional };
};

const sameKind = (a: unknown, b: unknown) =>
  typeof a === typeof b && Array.isArray(a) === Array.isArray(b);

const conformValue = (
  shape: unknown,
  value: unknown,
  key: string,
  optional: Set<string>,
): unknown => {
  if (Array.isArray(shape)) {
    if (!Array.isArray(value)) return shape;
    if (shape.length === 0) return value;
    const item = itemShape(shape);
    const inside = new Set([...optional, ...item.optional]);
    return value.map((entry) => conformValue(item.sample, entry, key, inside));
  }

  if (isPlainObject(shape)) {
    if (!isPlainObject(value)) return shape;
    const result: Plain = { ...value };
    for (const [childKey, childShape] of Object.entries(shape)) {
      if (value[childKey] === undefined) {
        if (!optional.has(childKey)) result[childKey] = childShape;
      } else if (FIXED_KEYS.has(childKey)) {
        // Design data (such as decoration coordinates) only needs the right kind of value.
        if (!sameKind(childShape, value[childKey])) result[childKey] = childShape;
      } else {
        result[childKey] = conformValue(childShape, value[childKey], childKey, optional);
      }
    }
    return result;
  }

  if (typeof value !== typeof shape) return shape;
  // An empty image source would stop the page from rendering.
  if (value === '' && ASSET_KEYS.has(key)) return shape;
  return value;
};

/** Merges stored content with a section's default shape. */
export const conformContent = (shape: Plain, value: unknown, optional: string[] = []) =>
  conformValue(shape, value, '', new Set(optional)) as Plain;

/** Replaces media references with loadable URLs throughout a section's content. */
export const resolveContentAssets = (value: unknown): unknown => {
  if (typeof value === 'string') return resolveAsset(value);
  if (Array.isArray(value)) return value.map(resolveContentAssets);
  if (!isPlainObject(value)) return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, child]) => [key, resolveContentAssets(child)]),
  );
};

export type ContentPath = (string | number)[];

export const getAtPath = (source: unknown, path: ContentPath) =>
  path.reduce<unknown>(
    (current, key) => (current as Record<string | number, unknown> | undefined)?.[key],
    source,
  );

/** Returns a copy of `source` with the value at `path` replaced. */
export const setAtPath = <T>(source: T, path: ContentPath, value: unknown): T => {
  if (path.length === 0) return value as T;
  const [key, ...rest] = path;
  const copy = (Array.isArray(source) ? [...source] : { ...(source as object) }) as Record<
    string | number,
    unknown
  >;
  copy[key] = setAtPath(copy[key], rest, value);
  return copy as T;
};

/** Every editable string in the content, with the path that leads to it. */
export const listStrings = (
  value: unknown,
  path: ContentPath = [],
): { path: ContentPath; key: string; value: string }[] => {
  if (typeof value === 'string') {
    const key = [...path].reverse().find((step) => typeof step === 'string') ?? '';
    return [{ path, key: String(key), value }];
  }
  if (value === null || typeof value !== 'object') return [];

  return Object.entries(value).flatMap(([key, child]) =>
    FIXED_KEYS.has(key)
      ? []
      : listStrings(child, [...path, Array.isArray(value) ? Number(key) : key]),
  );
};
