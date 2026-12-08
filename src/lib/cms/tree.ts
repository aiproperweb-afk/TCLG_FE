import type { CmsNode } from '@/types/cms.types';

const SLOTS = ['content'];
const CONTAINERS = new Set(['Section', 'Grid', 'Flex', 'Card']);

/** Visits every block, including those nested in slots. */
export function walkNodes(nodes: CmsNode[], visit: (node: CmsNode) => void) {
  for (const node of nodes) {
    visit(node);
    if (!CONTAINERS.has(node.type)) continue;
    for (const slot of SLOTS) {
      const children = node.props[slot];
      if (Array.isArray(children)) walkNodes(children as CmsNode[], visit);
    }
  }
}
