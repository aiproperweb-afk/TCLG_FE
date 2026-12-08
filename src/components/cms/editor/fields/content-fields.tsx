/** Builds Puck fields for a site section from the shape of its content. */
import { FieldLabel, type Field, type Fields } from '@puckeditor/core';
import { ASSET_KEYS, cloneJson, FIXED_KEYS, isPlainObject, itemShape } from '@/lib/cms/content';
import { ICON_NAMES } from '@/lib/cms/icons';
import { fieldLabel } from '@/lib/cms/labels';
import { MediaInput } from './MediaInput';
import { StringListInput } from './StringListInput';

const LONG_TEXT = new Set(['title', 'description', 'subtitle', 'quote', 'summary', 'note', 'text']);

/** Text values limited to a fixed set of design options. */
const CHOICES: Record<string, string[]> = {
  appearance: ['panel', 'plain'],
  shade: ['dark', 'plum', 'light'],
  focus: ['center', 'top', 'bottom'],
  imageSide: ['left', 'right'],
};

const imageField = (label: string): Field<string> => ({
  type: 'custom',
  label,
  render: ({ value, onChange }) => (
    <FieldLabel label={label} el="div">
      <MediaInput value={value} onChange={onChange} label={label} />
    </FieldLabel>
  ),
});

const listField = (label: string): Field<string[]> => ({
  type: 'custom',
  label,
  render: ({ value, onChange }) => (
    <FieldLabel label={label}>
      <StringListInput value={value} onChange={onChange} />
    </FieldLabel>
  ),
});

const summarize = (item: Record<string, unknown>, index?: number) => {
  const name = ['title', 'label', 'name', 'value', 'author', 'alt', 'tier'].find(
    (key) => typeof item?.[key] === 'string' && item[key],
  );
  return name ? String(item[name]) : `Item ${(index ?? 0) + 1}`;
};

const fieldFor = (key: string, value: unknown): Field | null => {
  const label = fieldLabel(key);

  if (typeof value === 'string') {
    if (ASSET_KEYS.has(key)) return imageField(label) as Field;
    if (Object.hasOwn(CHOICES, key)) {
      return { type: 'select', label, options: CHOICES[key].map((option) => ({ label: fieldLabel(option), value: option })) };
    }
    if (key === 'icon') {
      return { type: 'select', label, options: ICON_NAMES.map((name) => ({ label: name, value: name })) };
    }
    const long = LONG_TEXT.has(key) || value.length > 60 || value.includes('\n');
    return { type: long ? 'textarea' : 'text', label };
  }
  if (typeof value === 'number') return { type: 'number', label };
  if (typeof value === 'boolean') {
    return {
      type: 'radio',
      label,
      options: [
        { label: 'Yes', value: true },
        { label: 'No', value: false },
      ],
    };
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return null;
    if (value.every((item) => typeof item === 'string')) return listField(label) as Field;
    const { sample } = itemShape(value);
    if (!isPlainObject(sample)) return null;
    return {
      type: 'array',
      label,
      arrayFields: contentFields(sample),
      defaultItemProps: cloneJson(value[0]),
      getItemSummary: summarize,
    } as Field;
  }
  if (isPlainObject(value)) {
    return { type: 'object', label, objectFields: contentFields(value) } as Field;
  }
  return null;
};

/** Design measurements and identifiers are left out; they travel with the content. */
export function contentFields(shape: Record<string, unknown>): Fields {
  return Object.fromEntries(
    Object.entries(shape).flatMap(([key, value]) => {
      if (FIXED_KEYS.has(key)) return [];
      const field = fieldFor(key, value);
      return field ? [[key, field]] : [];
    }),
  );
}
