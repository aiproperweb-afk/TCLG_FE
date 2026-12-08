/** The style controls offered to editors, and the values each one accepts. */
import type { ValueKind } from './values';

export interface StyleProperty {
  key: string;
  label: string;
  /** A free value checked against a pattern… */
  kind?: ValueKind;
  /** …or a fixed list of choices. */
  options?: string[];
  /** The value is an image from the media library. */
  image?: boolean;
  placeholder?: string;
}

const value = (key: string, label: string, kind: ValueKind, placeholder = ''): StyleProperty => ({
  key,
  label,
  kind,
  placeholder,
});

const choice = (key: string, label: string, options: string[]): StyleProperty => ({
  key,
  label,
  options,
});

const SIDES = ['Top', 'Right', 'Bottom', 'Left'];
const box = (prefix: string, label: string, kind: ValueKind) =>
  SIDES.map((side) => value(`${prefix}${side}`, `${label} ${side.toLowerCase()}`, kind, '16px'));

const ALIGN = ['stretch', 'flex-start', 'center', 'flex-end'];

export const STYLE_GROUPS: { title: string; properties: StyleProperty[] }[] = [
  {
    title: 'Typography',
    properties: [
      choice('fontFamily', 'Font', ['display', 'sans', 'figtree', 'serif', 'mono']),
      value('fontSize', 'Font size', 'length', '24px'),
      choice('fontWeight', 'Weight', ['300', '400', '500', '600', '700', '800', '900']),
      value('lineHeight', 'Line height', 'lineHeight', '1.4'),
      value('letterSpacing', 'Letter spacing', 'length', '0.02em'),
      choice('textAlign', 'Text align', ['left', 'center', 'right', 'justify']),
      choice('textTransform', 'Capitals', ['none', 'uppercase', 'lowercase', 'capitalize']),
      choice('fontStyle', 'Slant', ['normal', 'italic']),
      choice('textDecoration', 'Decoration', ['none', 'underline', 'line-through']),
      value('color', 'Text colour', 'color'),
    ],
  },
  {
    title: 'Background',
    properties: [
      value('backgroundColor', 'Background colour', 'color'),
      { key: 'backgroundImage', label: 'Background image', image: true },
      choice('backgroundSize', 'Image size', ['cover', 'contain', 'auto']),
      choice('backgroundPosition', 'Image position', ['center', 'top', 'bottom', 'left', 'right']),
      value('gradientFrom', 'Gradient from', 'color'),
      value('gradientTo', 'Gradient to', 'color'),
      value('gradientAngle', 'Gradient angle', 'angle', '180deg'),
    ],
  },
  {
    title: 'Spacing',
    properties: [...box('padding', 'Padding', 'length'), ...box('margin', 'Margin', 'spacing')],
  },
  {
    title: 'Size',
    properties: [
      value('width', 'Width', 'size', '100%'),
      value('height', 'Height', 'size', 'auto'),
      value('minWidth', 'Min width', 'size'),
      value('maxWidth', 'Max width', 'size', '720px'),
      value('minHeight', 'Min height', 'size', '320px'),
      value('maxHeight', 'Max height', 'size'),
      choice('aspectRatio', 'Aspect ratio', ['auto', '1/1', '4/3', '3/2', '16/9', '21/9', '3/4', '2/3', '9/16']),
      choice('objectFit', 'Image fit', ['cover', 'contain', 'fill']),
      choice('objectPosition', 'Image focus', ['center', 'top', 'bottom', 'left', 'right']),
    ],
  },
  {
    title: 'Layout and alignment',
    properties: [
      choice('display', 'Display', ['block', 'flex', 'grid', 'inline-block', 'none']),
      choice('columns', 'Grid columns', ['1', '2', '3', '4', '5', '6']),
      choice('flexDirection', 'Direction', ['row', 'column', 'row-reverse', 'column-reverse']),
      choice('flexWrap', 'Wrapping', ['wrap', 'nowrap']),
      choice('alignItems', 'Align items', ALIGN),
      choice('justifyContent', 'Distribute', [
        'flex-start',
        'center',
        'flex-end',
        'space-between',
        'space-around',
      ]),
      choice('alignSelf', 'Align self', ['auto', ...ALIGN]),
      value('gap', 'Gap', 'length', '24px'),
      value('rowGap', 'Row gap', 'length', '24px'),
      value('columnGap', 'Column gap', 'length', '24px'),
    ],
  },
  {
    title: 'Border and effects',
    properties: [
      value('borderWidth', 'Border width', 'length', '1px'),
      choice('borderStyle', 'Border style', ['none', 'solid', 'dashed', 'dotted']),
      value('borderColor', 'Border colour', 'color'),
      value('borderRadius', 'Corner radius', 'length', '16px'),
      choice('boxShadow', 'Shadow', ['none', 'soft', 'card', 'lifted']),
      value('opacity', 'Opacity', 'opacity', '0.8'),
    ],
  },
];

export const PROPERTY_BY_KEY = new Map(
  STYLE_GROUPS.flatMap((group) => group.properties).map((property) => [property.key, property]),
);
