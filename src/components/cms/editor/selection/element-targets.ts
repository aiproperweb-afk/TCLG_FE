/** Finding and describing individual elements inside a section on the canvas. */
import { elementSelector } from '@/lib/cms/document-css';

const TEXT_OWNERS = 'img,h1,h2,h3,h4,h5,h6,p';
const IGNORED = new Set(['br', 'style', 'script', 'source']);

const KINDS: Record<string, string> = {
  a: 'Link',
  button: 'Button',
  img: 'Image',
  h1: 'Heading',
  h2: 'Heading',
  h3: 'Heading',
  h4: 'Heading',
  p: 'Text',
  li: 'List item',
  ul: 'List',
  ol: 'Ordered list',
  span: 'Text',
  em: 'Text',
  strong: 'Text',
  section: 'Section',
  div: 'Group',
  header: 'Header',
  footer: 'Footer',
  nav: 'Navigation',
  form: 'Form',
  figure: 'Figure',
  aside: 'Banner',
  article: 'Card',
};

export const normalizeText = (text: string | null | undefined) =>
  (text ?? '').replace(/\s+/g, ' ').trim();

/** The element a click should select: decoration inside links and icons defers to them. */
export function pickElement(target: Element, wrapper: Element): Element | null {
  const svg = target.closest('svg');
  let element: Element | null = svg ? svg.parentElement : target;
  if (!element || element === wrapper || !wrapper.contains(element)) return null;

  const control = element.closest('a,button');
  if (control && wrapper.contains(control) && !element.matches(TEXT_OWNERS)) element = control;
  return element;
}

/** The element's position below its section wrapper, or null if it cannot be addressed. */
export function pathOf(element: Element, wrapper: Element): string | null {
  const steps: string[] = [];
  let node: Element = element;

  while (node !== wrapper) {
    const parent: Element | null = node.parentElement;
    if (!parent) return null;
    steps.unshift(`${node.localName}:${Array.prototype.indexOf.call(parent.children, node)}`);
    node = parent;
  }
  const path = steps.join('>');
  return elementSelector('x', path) ? path : null;
}

export const wrapperOf = (canvas: Document, nodeId: string) =>
  canvas.querySelector(`[data-cms-id="${CSS.escape(nodeId)}"]`);

export const elementAt = (canvas: Document, nodeId: string, path: string) => {
  const selector = elementSelector(CSS.escape(nodeId), path);
  return selector ? canvas.querySelector(selector) : null;
};

export function describeElement(element: Element) {
  const kind = KINDS[element.localName] ?? element.localName;
  const text =
    element.localName === 'img'
      ? element.getAttribute('alt') || 'decorative image'
      : normalizeText(element.textContent);
  if (!text) return element.querySelector('img') ? `${kind} with image` : kind;
  return `${kind} “${text.length > 48 ? `${text.slice(0, 47)}…` : text}”`;
}

/** Direct children worth selecting, so nested elements can be reached from the panel. */
export const childElements = (element: Element, wrapper: Element) =>
  Array.from(element.children).flatMap((child) => {
    if (IGNORED.has(child.localName) || child.localName === 'svg') return [];
    const path = pathOf(child, wrapper);
    return path ? [{ path, summary: describeElement(child) }] : [];
  });
