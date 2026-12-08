/**
 * Works out which content fields an element shows, by matching what is drawn
 * (text, image source, link address) with the section's content.
 */
import { ASSET_KEYS, listStrings, type ContentPath } from '@/lib/cms/content';
import { resolveAsset } from '@/lib/cms/values';
import type { ElementBinding } from './editor-context';
import { normalizeText } from './element-targets';

interface Entry {
  path: ContentPath;
  key: string;
  value: string;
}

const MAX_BINDINGS = 40;
/** Short strings must fill an element exactly; longer ones may sit inside it. */
const SUBSTRING_LENGTH = 12;

const kindOf = ({ key }: Entry): ElementBinding['kind'] => {
  if (/href$/i.test(key)) return 'link';
  return ASSET_KEYS.has(key) ? 'image' : 'text';
};

/** The innermost nodes whose whole text is exactly `text`, in document order. */
const textHolders = (root: Element, text: string) =>
  [root, ...Array.from(root.querySelectorAll('*'))].filter((node) => {
    if (normalizeText(node.textContent) !== text) {
      return Array.from(node.childNodes).some(
        (child) => child.nodeType === 3 && normalizeText(child.textContent) === text,
      );
    }
    return !Array.from(node.children).some((child) => normalizeText(child.textContent) === text);
  });

const imageSource = (image: Element) => {
  const source = image.getAttribute('src') ?? '';
  if (!source.startsWith('/_next/image')) return source;
  return new URL(source, 'http://local').searchParams.get('url') ?? source;
};

const within = (element: Element, selector: string) => [
  ...(element.matches(selector) ? [element] : []),
  ...Array.from(element.querySelectorAll(selector)),
];

/**
 * When several fields hold the same value, the n-th appearance on screen belongs
 * to the n-th field.
 */
const pickByPosition = (entries: Entry[], all: Element[], inside: (node: Element) => boolean) =>
  all.flatMap((node, index) =>
    inside(node) ? [entries[Math.min(index, entries.length - 1)]] : [],
  );

const groupByValue = (entries: Entry[]) => {
  const groups = new Map<string, Entry[]>();
  for (const entry of entries) {
    groups.set(entry.value, [...(groups.get(entry.value) ?? []), entry]);
  }
  return [...groups.values()];
};

const matchText = (entries: Entry[], element: Element, wrapper: Element) =>
  groupByValue(entries).flatMap((group) => {
    const text = normalizeText(group[0].value);
    if (!text) return [];
    const found = pickByPosition(
      group,
      textHolders(wrapper, text),
      (node) => element === node || element.contains(node),
    );
    if (found.length) return found;
    const partial =
      text.length >= SUBSTRING_LENGTH && normalizeText(element.textContent).includes(text);
    return partial ? [group[0]] : [];
  });

const matchAttribute = (
  entries: Entry[],
  element: Element,
  wrapper: Element,
  selector: string,
  read: (node: Element) => string,
  resolve: (value: string) => string,
) =>
  groupByValue(entries).flatMap((group) => {
    const expected = resolve(group[0].value);
    const nodes = within(wrapper, selector).filter((node) => read(node) === expected);
    return pickByPosition(group, nodes, (node) => element.contains(node) || node.contains(element));
  });

export function findBindings(element: Element, wrapper: Element, content: unknown) {
  const entries = listStrings(content).filter((entry) => entry.value !== '');
  const ofKind = (kind: ElementBinding['kind']) =>
    entries.filter((entry) => kindOf(entry) === kind);

  const images = matchAttribute(
    ofKind('image'),
    // An image binds only to itself or its container, never to a surrounding link.
    element,
    wrapper,
    'img',
    imageSource,
    resolveAsset,
  ).filter(() => element.matches('img') || element.querySelector('img') !== null);

  const links = matchAttribute(
    ofKind('link'),
    element,
    wrapper,
    'a',
    (node) => node.getAttribute('href') ?? '',
    (value) => value,
  );

  // An image's description is edited together with its source.
  const descriptions = images.flatMap((image) => {
    const parent = image.path.slice(0, -1).join('.');
    return entries.filter(
      (entry) => entry.key === 'alt' && entry.path.slice(0, -1).join('.') === parent,
    );
  });

  // Image descriptions are not drawn as text, so they must not count as appearances of it.
  const drawn = ofKind('text').filter((entry) => entry.key !== 'alt');
  const found = [...matchText(drawn, element, wrapper), ...images, ...descriptions, ...links];
  const unique = new Map(found.map((entry) => [entry.path.join('.'), entry]));

  return [...unique.values()]
    .slice(0, MAX_BINDINGS)
    .map((entry): ElementBinding => ({ path: entry.path, kind: kindOf(entry) }));
}

/** The list item every binding belongs to, if there is exactly one such item. */
export function commonItemPath(bindings: ElementBinding[]): ContentPath | null {
  if (bindings.length === 0) return null;
  const [first, ...rest] = bindings.map((binding) => binding.path);
  let length = 0;
  while (length < first.length && rest.every((path) => path[length] === first[length])) {
    length += 1;
  }
  const shared = first.slice(0, length);
  const index = shared.findLastIndex((step) => typeof step === 'number');
  return index < 0 ? null : shared.slice(0, index + 1);
}
