import type { BuddhaLink, BuddhaNode } from "../data/buddhism";

/* -------------------------- simulation types ------------------------- */

export interface SimNode extends BuddhaNode {
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
  index?: number;
  /** render radius in graph units (scaled by degree) */
  r: number;
  /** stable phase for the idle drift animation */
  phase: number;
}

export interface SimLink extends BuddhaLink {
  /** curvature factor; non-zero separates parallel edges */
  bend: number;
  /** stable offset so particles don't travel in lockstep */
  pOffset: number;
}

/* ------------------------------ helpers ------------------------------ */

export function hashCode(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function hexToRgb(hex: string): [number, number, number] {
  const m = hex.replace("#", "");
  return [
    parseInt(m.slice(0, 2), 16),
    parseInt(m.slice(2, 4), 16),
    parseInt(m.slice(4, 6), 16),
  ];
}

export function withAlpha(hex: string, a: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

export function lighten(hex: string, amt: number): string {
  const [r, g, b] = hexToRgb(hex).map((c) => Math.round(c + (255 - c) * amt));
  return `rgb(${r},${g},${b})`;
}

export function darken(hex: string, amt: number): string {
  const [r, g, b] = hexToRgb(hex).map((c) => Math.round(c * (1 - amt)));
  return `rgb(${r},${g},${b})`;
}

/* --------------------------- graph prep ------------------------------ */

/**
 * Decorates raw nodes/links with render metadata. Node objects are created
 * once per id and reused across filter operations so the force layout keeps
 * its positions when categories are toggled.
 */
const nodePool = new Map<string, SimNode>();
let linkSeq = 0;

export function prepareNodes(nodes: BuddhaNode[], allLinks: BuddhaLink[]): SimNode[] {
  // degree over the FULL dataset so sizes stay stable while filtering
  const degree = new Map<string, number>();
  for (const l of allLinks) {
    degree.set(l.source, (degree.get(l.source) ?? 0) + 1);
    degree.set(l.target, (degree.get(l.target) ?? 0) + 1);
  }
  return nodes.map((n) => {
    let sim = nodePool.get(n.id);
    if (!sim) {
      const d = degree.get(n.id) ?? 1;
      sim = {
        ...n,
        r: Math.min(19, 9.5 + d * 1.15),
        phase: ((hashCode(n.id) % 1000) / 1000) * Math.PI * 2,
      };
      nodePool.set(n.id, sim);
    }
    return sim;
  });
}

export function prepareLinks(links: BuddhaLink[]): SimLink[] {
  // group parallel edges between the same pair to fan them out
  const pairCount = new Map<string, number>();
  const pairSeen = new Map<string, number>();
  for (const l of links) {
    const key = [l.source, l.target].sort().join("|");
    pairCount.set(key, (pairCount.get(key) ?? 0) + 1);
  }
  return links.map((l) => {
    const key = [l.source, l.target].sort().join("|");
    const idx = pairSeen.get(key) ?? 0;
    pairSeen.set(key, idx + 1);
    const count = pairCount.get(key) ?? 1;
    const bend = count === 1 ? 0.09 : (idx - (count - 1) / 2) * 0.32;
    return {
      ...l,
      bend,
      pOffset: ((hashCode(l.source + l.target) + ++linkSeq * 137) % 997) / 997,
    };
  });
}

export function buildAdjacency(links: BuddhaLink[]): Map<string, Set<string>> {
  const adj = new Map<string, Set<string>>();
  const touch = (a: string, b: string) => {
    if (!adj.has(a)) adj.set(a, new Set());
    adj.get(a)!.add(b);
  };
  for (const l of links) {
    touch(l.source, l.target);
    touch(l.target, l.source);
  }
  return adj;
}

/** Slow sinusoidal idle drift, deterministic per node. */
export function driftOffset(node: SimNode, t: number): { dx: number; dy: number } {
  const a = 2.6;
  return {
    dx: Math.sin(t * 0.00032 + node.phase) * a,
    dy: Math.cos(t * 0.00026 + node.phase * 1.7) * a,
  };
}

export function driftPos(node: SimNode, t: number): { x: number; y: number } {
  const { dx, dy } = driftOffset(node, t);
  return { x: (node.x ?? 0) + dx, y: (node.y ?? 0) + dy };
}
