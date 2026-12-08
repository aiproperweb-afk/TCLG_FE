/** Turns validated style values into CSS declarations. Anything else is dropped. */
import type { Declarations } from '@/types/cms.types';
import { PROPERTY_BY_KEY } from './style-properties';
import { isAssetRef, isValidValue, resolveAsset } from './values';

const FONTS: Record<string, string> = {
  display: 'var(--font-display)',
  sans: 'var(--font-sans)',
  figtree: 'var(--font-figtree)',
  serif: "Georgia, 'Times New Roman', serif",
  mono: 'ui-monospace, Consolas, monospace',
};

const SHADOWS: Record<string, string> = {
  none: 'none',
  soft: '0 6px 18px rgb(0 0 0 / 8%)',
  card: '0 10px 30px rgb(23 14 11 / 10%)',
  lifted: '0 24px 60px rgb(23 14 11 / 18%)',
};

/** Combined into `background-image` below rather than emitted on their own. */
const COMPOSED = new Set(['backgroundImage', 'gradientFrom', 'gradientTo', 'gradientAngle']);

const kebab = (key: string) => key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

export const isAllowedDeclaration = (key: string, value: string) => {
  const property = PROPERTY_BY_KEY.get(key);
  if (!property || value === '') return false;
  if (property.image) return isAssetRef(value);
  if (property.options) return property.options.includes(value);
  return property.kind ? isValidValue(property.kind, value) : false;
};

const backgroundLayers = (values: Record<string, string>) => {
  const layers: string[] = [];
  const { gradientFrom, gradientTo, gradientAngle = '180deg', backgroundImage } = values;

  if (gradientFrom && gradientTo) {
    layers.push(`linear-gradient(${gradientAngle}, ${gradientFrom}, ${gradientTo})`);
  }
  if (backgroundImage) layers.push(`url("${resolveAsset(backgroundImage)}")`);
  return layers;
};

const toCssValue = (key: string, value: string) => {
  if (key === 'fontFamily') return FONTS[value];
  if (key === 'boxShadow') return SHADOWS[value];
  return value;
};

/** `columns` is a convenience that maps onto a grid template. */
const toDeclaration = (key: string, value: string) =>
  key === 'columns'
    ? `grid-template-columns:repeat(${value},minmax(0,1fr))!important`
    : `${kebab(key)}:${toCssValue(key, value)}!important`;

/**
 * `!important` makes an editor's explicit choice win over the component's own
 * stylesheet, whatever its specificity.
 */
export const toCss = (declarations: Declarations, { revealHidden = false } = {}) => {
  const values = Object.fromEntries(
    Object.entries(declarations).filter(
      (entry): entry is [string, string] =>
        typeof entry[1] === 'string' && isAllowedDeclaration(entry[0], entry[1]),
    ),
  );
  const rules = Object.entries(values)
    .filter(([key]) => !COMPOSED.has(key))
    .map(([key, value]) =>
      // In the editor a hidden block stays visible (faded) so it can still be selected.
      revealHidden && key === 'display' && value === 'none'
        ? 'opacity:.35!important;outline:2px dashed #94a3b8!important;outline-offset:-2px!important'
        : toDeclaration(key, value),
    );

  const layers = backgroundLayers(values);
  if (layers.length) rules.push(`background-image:${layers.join(',')}!important`);
  // A fixed width must still shrink on narrower screens.
  if (values.width && !values.maxWidth) rules.push('max-width:100%!important');

  return rules.join(';');
};
