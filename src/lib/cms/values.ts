/**
 * Rules for links, asset references and style values. The backend enforces the
 * same rules (`validators/cmsValues.schema.js`); change both together.
 */
const MEDIA_REF = /^media:([a-f0-9]{24})$/;
/** Files shipped in the website's /public folder. */
const LOCAL_ASSET = /^\/(images|icons)\/(?!.*\.\.)[A-Za-z0-9_\-./]+\.(webp|png|jpe?g|gif|avif|svg)$/;

export const MEDIA_ROUTE = '/cms-media';

export const isAssetRef = (value: string) => MEDIA_REF.test(value) || LOCAL_ASSET.test(value);

/** Turns a stored reference into a URL the browser can load. */
export const resolveAsset = (value: string) => {
  const match = MEDIA_REF.exec(value);
  return match ? `${MEDIA_ROUTE}/${match[1]}` : value;
};

export const isSafeUrl = (value: string) =>
  value === '' ||
  // Control characters and whitespace can disguise a scheme such as "javascript:".
  (!/[\u0000- \u007f\\]/.test(value) && /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i.test(value));

const LENGTH = /^(0|-?\d{1,4}(\.\d{1,3})?(px|%|rem|em|vw|vh))$/;
const SIZE = /^(auto|0|\d{1,4}(\.\d{1,3})?(px|%|rem|em|vw|vh))$/;
const SPACING = /^(auto|0|-?\d{1,4}(\.\d{1,3})?(px|%|rem|em|vw|vh))$/;
const LINE_HEIGHT = /^(normal|[0-4](\.\d{1,3})?|\d{1,3}(\.\d{1,3})?(px|rem|em|%))$/;
const COLOR =
  /^(transparent|#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})|rgba?\(\s*\d{1,3}%?(\s*[, ]\s*\d{1,3}%?){2}(\s*[,/]\s*(0|1|0?\.\d{1,3}|\d{1,3}%))?\s*\)|var\(--color-[a-z0-9-]{1,40}\))$/;
const ANGLE = /^([0-9]|[1-9]\d|[12]\d\d|3[0-5]\d|360)deg$/;
const OPACITY = /^(0(\.\d{1,2})?|1(\.0{1,2})?)$/;

export type ValueKind =
  'length' | 'size' | 'spacing' | 'lineHeight' | 'color' | 'angle' | 'opacity';

const PATTERNS: Record<ValueKind, RegExp> = {
  length: LENGTH,
  size: SIZE,
  spacing: SPACING,
  lineHeight: LINE_HEIGHT,
  color: COLOR,
  angle: ANGLE,
  opacity: OPACITY,
};

export const isValidValue = (kind: ValueKind, value: string) =>
  value.length <= 80 && PATTERNS[kind].test(value);
