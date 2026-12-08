/**
 * Checks that the built-in content of every CMS page passes the backend's document
 * validator, so the first save of any page in the editor can never be rejected.
 *
 *   node scripts/check-cms-defaults.mjs [path-to-backend]   (default: ../../TGLG_BE)
 */
import { createJiti } from "jiti";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, "..", "src");
const backend = path.resolve(process.argv[2] ?? path.join(here, "..", "..", "..", "TGLG_BE"));

const jiti = createJiti(import.meta.url, { jsx: true, alias: { "@": src } });
const { buildDefaultDocument, DEFAULT_PAGE_PATHS } = await jiti.import(
  path.join(src, "components/cms/defaults/index.ts"),
);
const { SECTIONS } = await jiti.import(path.join(src, "components/cms/sections/registry.ts"));
const { validateDocument } = await import(
  pathToFileURL(path.join(backend, "src/validators/cmsDocument.schema.js")).href
);
const { CATALOG_PAGES } = await import(pathToFileURL(path.join(backend, "src/config/cmsPages.js")).href);

let failures = 0;
const fail = (message) => {
  failures += 1;
  console.error(`✗ ${message}`);
};

const catalog = new Set(CATALOG_PAGES.map((page) => page.path));
for (const pagePath of catalog) {
  if (!DEFAULT_PAGE_PATHS.includes(pagePath)) fail(`${pagePath}: catalog page has no built-in content`);
}

for (const pagePath of DEFAULT_PAGE_PATHS) {
  if (!catalog.has(pagePath)) fail(`${pagePath}: built-in content for a page the backend does not know`);
  const doc = buildDefaultDocument(pagePath);
  for (const node of doc.content) {
    if (!SECTIONS[node.props.section]) fail(`${pagePath}: unknown section ${node.props.section}`);
  }
  const { issues } = validateDocument(doc);
  if (issues) {
    for (const issue of issues.slice(0, 10)) fail(`${pagePath}: ${issue.path} — ${issue.message}`);
  } else {
    console.log(`✓ ${pagePath} (${doc.content.length} sections)`);
  }
}

// Each section's own starting content must be valid too (it is used when a section is added).
const sample = {
  root: { props: {} },
  content: Object.entries(SECTIONS).map(([section, definition], index) => ({
    type: "SiteSection",
    props: { id: `check-${index}`, section, content: definition.content, style: {}, elements: {} },
  })),
  zones: {},
};
const { issues } = validateDocument(sample);
if (issues) for (const issue of issues.slice(0, 20)) fail(`section defaults: ${issue.path} — ${issue.message}`);
else console.log(`✓ ${Object.keys(SECTIONS).length} section defaults`);

if (failures) {
  console.error(`\n${failures} problem(s) found.`);
  process.exit(1);
}
console.log("\nAll built-in CMS content is valid.");
