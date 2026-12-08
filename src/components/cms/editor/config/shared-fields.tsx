import { FieldLabel, type CustomField } from '@puckeditor/core';
import { isSafeUrl } from '@/lib/cms/values';
import type { StyleSet } from '@/types/cms.types';
import { LinkInput } from '../fields/LinkInput';
import { MediaInput } from '../fields/MediaInput';
import { StyleEditor } from '../fields/StyleEditor';

export const styleField: CustomField<StyleSet | undefined> = {
  type: 'custom',
  label: 'Style',
  render: ({ value, onChange }) => (
    <FieldLabel label="Style" el="div">
      <StyleEditor value={value} onChange={onChange} />
    </FieldLabel>
  ),
};

export const linkField: CustomField<string | undefined> = {
  type: 'custom',
  label: 'Link',
  render: ({ value, onChange }) => (
    <FieldLabel label="Link">
      <LinkInput value={value} onChange={onChange} isValid={isSafeUrl} />
    </FieldLabel>
  ),
};

export const imageSourceField: CustomField<string | undefined> = {
  type: 'custom',
  label: 'Image',
  render: ({ value, onChange }) => (
    <FieldLabel label="Image" el="div">
      <MediaInput value={value} onChange={onChange} label="Image" allowEmpty />
    </FieldLabel>
  ),
};

/** A field that stops oversized blocks appearing inside other blocks. */
export const contentSlot = { type: 'slot' as const, disallow: ['SiteSection'] };

export const options = <T extends string>(...values: T[]) =>
  values.map((value) => ({ label: value, value }));

/** `{ value: 'Label' }` → select options with readable labels. */
export const labelled = <T extends string>(entries: Record<T, string>) =>
  (Object.entries(entries) as [T, string][]).map(([value, label]) => ({ label, value }));
