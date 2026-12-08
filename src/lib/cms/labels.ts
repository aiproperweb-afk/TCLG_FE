/** Readable names for content keys, e.g. "ctaLabel" → "Cta label". */
const NAMES: Record<string, string> = {
  href: 'Link',
  src: 'Image',
  alt: 'Image description',
  cta: 'Button',
};

export const fieldLabel = (key: string) => {
  if (Object.hasOwn(NAMES, key)) return NAMES[key];
  const words = key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};
