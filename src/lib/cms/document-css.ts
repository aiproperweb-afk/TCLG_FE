/** Builds the stylesheet of a CMS document from the styles stored on its blocks. */
import type { Breakpoint, CmsDocument, CmsNode, Declarations, StyleSet } from '@/types/cms.types';
import { toCss } from './declarations';
import { walkNodes } from './tree';

const MEDIA: Record<Breakpoint, string> = {
  desktop: '',
  tablet: '@media (max-width:1023.98px)',
  mobile: '@media (max-width:639.98px)',
};

/** Column counts apply only to their own range, so a desktop choice never squeezes phones. */
const COLUMN_MEDIA: Record<Breakpoint, string> = {
  desktop: '@media (min-width:1024px)',
  tablet: '@media (min-width:640px) and (max-width:1023.98px)',
  mobile: '@media (max-width:639.98px)',
};

const LAYOUT_KEYS = new Set([
  'columns',
  'flexDirection',
  'flexWrap',
  'alignItems',
  'justifyContent',
  'gap',
]);
const WRAPPER_KEYS = new Set([
  'marginTop',
  'marginRight',
  'marginBottom',
  'marginLeft',
  'alignSelf',
  'textAlign',
  'display',
]);

interface Target {
  selector: string;
  keys: (key: string) => boolean;
}

const SLOT_PATHS: Record<string, string> = {
  Section: ' > div > div',
  Grid: ' > div',
  Flex: ' > div',
  Card: ' > div',
};

/** Which elements of a block receive which of its style properties. */
const targetsOf = (node: CmsNode, base: string): Target[] => {
  const slot = SLOT_PATHS[node.type];
  if (slot) {
    return [
      { selector: base, keys: (key) => !LAYOUT_KEYS.has(key) },
      { selector: `${base}${slot}`, keys: (key) => LAYOUT_KEYS.has(key) },
    ];
  }
  if (node.type === 'Button') {
    return [
      { selector: base, keys: (key) => WRAPPER_KEYS.has(key) },
      { selector: `${base} > *`, keys: (key) => !WRAPPER_KEYS.has(key) },
    ];
  }
  if (node.type === 'Image') {
    const onImage = (key: string) => key === 'objectFit' || key === 'borderRadius';
    return [
      { selector: base, keys: (key) => !onImage(key) },
      { selector: `${base} img`, keys: onImage },
    ];
  }
  // A site section's own element sits inside the wrapper that identifies it.
  if (node.type === 'SiteSection') return [{ selector: `${base} > *`, keys: () => true }];
  return [{ selector: base, keys: () => true }];
};

const pick = (declarations: Declarations, keep: (key: string) => boolean) =>
  Object.fromEntries(Object.entries(declarations).filter(([key]) => keep(key)));

const rule = (media: string, selector: string, body: string) => {
  if (!body) return '';
  return media ? `${media}{${selector}{${body}}}` : `${selector}{${body}}`;
};

interface CssOptions {
  /** Editor canvas: hidden blocks are shown faded instead of removed. */
  revealHidden?: boolean;
}

const styleRules = (style: StyleSet | undefined, targets: Target[], options: CssOptions = {}) =>
  (Object.keys(MEDIA) as Breakpoint[])
    .flatMap((breakpoint) => {
      const declarations = style?.[breakpoint];
      if (!declarations) return [];

      return targets.flatMap(({ selector, keys }) => {
        const own = pick(declarations, keys);
        const { columns, ...rest } = own;
        return [
          rule(MEDIA[breakpoint], selector, toCss(rest, options)),
          rule(COLUMN_MEDIA[breakpoint], selector, toCss({ columns })),
        ];
      });
    })
    .join('');

const ELEMENT_PATH = /^[a-z][a-z0-9]{0,15}:\d{1,3}(>[a-z][a-z0-9]{0,15}:\d{1,3}){0,19}$/;

export const blockSelector = (id: string) => `[data-cms-id="${id}"]`;

/** "section:0>div:1" → a child selector below the block, or null if malformed. */
export const elementSelector = (id: string, path: string) => {
  if (!ELEMENT_PATH.test(path)) return null;
  const steps = path.split('>').map((step) => {
    const [tag, index] = step.split(':');
    return `${tag}:nth-child(${Number(index) + 1})`;
  });
  return `${blockSelector(id)} > ${steps.join(' > ')}`;
};

const nodeCss = (node: CmsNode, options: CssOptions) => {
  const { id, style, elements } = node.props as {
    id: string;
    style?: StyleSet;
    elements?: Record<string, StyleSet>;
  };
  if (!/^[A-Za-z0-9_-]{1,100}$/.test(id)) return '';

  const own = styleRules(style, targetsOf(node, blockSelector(id)), options);
  const inner = Object.entries(elements ?? {}).map(([path, elementStyle]) => {
    const selector = elementSelector(id, path);
    return selector ? styleRules(elementStyle, [{ selector, keys: () => true }], options) : '';
  });
  return own + inner.join('');
};

export const buildDocumentCss = (document: CmsDocument, options: CssOptions = {}) => {
  let css = '';
  walkNodes(document.content as CmsNode[], (node) => {
    css += nodeCss(node, options);
  });
  return css;
};
