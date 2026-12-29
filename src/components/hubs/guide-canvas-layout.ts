// ============================================
// Atlas Munich – geometry of the guide tree (GuideCanvas)
//
// Pure functions, no React. `growTree` turns the guides into one tree:
//
//   - a card per topic that lists its guides, laid out first, because the
//     cards are what a reader came for and none may cover another;
//   - a clump of foliage behind every card, in the topic's colour, sized to
//     the card so it always shows round the edge;
//   - a trunk with its roots, and one limb per topic running up to its
//     clump, the outermost leaving lowest and thinning as they rise.
//
// Three shapes, picked by the width of the stage:
//
//   wide      a broad crown, the cards on an arc over the trunk
//   pair      a column of cards either side of the trunk (tablets)
//   phone     one column of cards, swaying left and right up the trunk
//
// Units are CSS pixels, y grows downwards and the trunk stands on (0, 0) in
// the middle of the stage: there is no zoom, so a label is always the same
// readable size. An angle `phi` is in degrees from straight up, positive to
// the right. Everything random is seeded from the data, so the same guides
// always grow the same tree, on the server and on every device.
// ============================================

import type { ExplorerTopic } from "@/lib/guide-tree-server";
import type { CategoryKey } from "@/types";

export interface Pt {
  x: number;
  y: number;
}

export interface Size {
  w: number;
  h: number;
}

type Cubic = readonly [Pt, Pt, Pt, Pt];

export type Shape = "phone" | "pair" | "wide";

/** Stage widths at which the tree changes shape. The stage's height classes
    in GuideCanvas are container queries on the same two numbers. */
export const PAIR_FROM = 560;
export const WIDE_FROM = 900;

export const shapeFor = (width: number): Shape =>
  width >= WIDE_FROM ? "wide" : width >= PAIR_FROM ? "pair" : "phone";

/** The card's inner measures. GuideCanvas sets the same ones on the HTML, so
    the size of every card is known before anything has been measured. */
export const CARD = {
  head: 34,
  pad: 6,
  /** A guide's row: a comfortable thumb on touch, tighter with a mouse. */
  row: { phone: 44, pair: 40, wide: 36 },
} as const;

const CARD_W = 252;

export const cardSize = (topic: ExplorerTopic, shape: Shape, width: number): Size => ({
  w: shape === "phone" ? Math.min(290, width - 48) : CARD_W,
  h: CARD.pad * 2 + CARD.head + topic.guides.length * CARD.row[shape],
});

/* ---------- small maths ---------- */

const rad = (deg: number) => (deg * Math.PI) / 180;
const toDeg = (r: number) => (r * 180) / Math.PI;
/** Unit vector for a heading `phi`. */
const heading = (phi: number): Pt => ({ x: Math.sin(rad(phi)), y: -Math.cos(rad(phi)) });
const phiOf = (v: Pt) => toDeg(Math.atan2(v.x, -v.y));
const move = (a: Pt, v: Pt, k: number): Pt => ({ x: a.x + v.x * k, y: a.y + v.y * k });
const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
const dist = (a: Pt, b: Pt) => Math.hypot(b.x - a.x, b.y - a.y);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const r1 = (v: number) => Math.round(v * 10) / 10;
const fmt = (p: Pt) => `${r1(p.x)} ${r1(p.y)}`;

function point(c: Cubic, t: number): Pt {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const d = 3 * u * t * t;
  const e = t * t * t;
  return {
    x: a * c[0].x + b * c[1].x + d * c[2].x + e * c[3].x,
    y: a * c[0].y + b * c[1].y + d * c[2].y + e * c[3].y,
  };
}

function tangent(c: Cubic, t: number): Pt {
  const u = 1 - t;
  const x =
    3 * u * u * (c[1].x - c[0].x) + 6 * u * t * (c[2].x - c[1].x) + 3 * t * t * (c[3].x - c[2].x);
  const y =
    3 * u * u * (c[1].y - c[0].y) + 6 * u * t * (c[2].y - c[1].y) + 3 * t * t * (c[3].y - c[2].y);
  const m = Math.hypot(x, y) || 1;
  return { x: x / m, y: y / m };
}

/** From a to b, leaving on heading phiA and arriving on heading phiB. */
function curve(a: Pt, b: Pt, phiA: number, phiB: number, bend = 0.38): Cubic {
  const length = dist(a, b);
  return [a, move(a, heading(phiA), length * bend), move(b, heading(phiB), -length * bend), b];
}

/** Deterministic 0..1 noise, seeded by a string (FNV-1a into mulberry32). */
function seeded(key: string) {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let s = h >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A branch as a filled shape: tapering from w0 to w1 with a collar where it
 * leaves its parent, and a rounded tip.
 */
function outline(c: Cubic, w0: number, w1: number, collar = 0.5): string {
  const steps = clamp(Math.round(dist(c[0], c[3]) / 16), 6, 18);
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = point(c, t);
    const d = tangent(c, t);
    const flare = 1 + collar * Math.max(0, 1 - t / 0.16) ** 2;
    const half = ((w1 + (w0 - w1) * (1 - t) ** 1.15) * flare) / 2;
    left.push(fmt({ x: p.x - d.y * half, y: p.y + d.x * half }));
    right.push(fmt({ x: p.x + d.y * half, y: p.y - d.x * half }));
  }
  const tip = r1(Math.max(w1 / 2, 0.4));
  return `M${left.join("L")}A${tip} ${tip} 0 0 0 ${right[steps]}L${right.reverse().slice(1).join("L")}Z`;
}

/* ---------- the model ---------- */

export interface Limb {
  topic: CategoryKey;
  d: string;
  /** Growth pivot: where it leaves the trunk. */
  base: Pt;
  delay: number;
}

/** One flat tone of a clump: its body, its shadow (lower right, away
    from the light) and its lit side (upper left). */
export type MassTone = "base" | "shade" | "light";

export interface Mass {
  tone: MassTone;
  cx: number;
  cy: number;
  r: number;
}

export interface Leaf {
  x: number;
  y: number;
  angle: number;
  /** Scale on the 20-unit blade. */
  s: number;
  tone: 0 | 1 | 2;
}

/** A topic: its card, and the foliage the card sits on. */
export interface Clump {
  topic: CategoryKey;
  index: number;
  side: -1 | 1;
  /** Centre of the card, and of the foliage behind it. */
  center: Pt;
  card: Size;
  /** Where the limb arrives, which the clump sways about. */
  stalk: Pt;
  masses: Mass[];
  leaves: Leaf[];
  delay: number;
  /** Negative animation delay, so neighbours never sway in step. */
  phase: number;
}

export interface TreeModel {
  shape: Shape;
  trunk: string;
  limbs: Limb[];
  roots: string[];
  grain: string[];
  shade: string;
  ground: { cx: number; cy: number; rx: number; ry: number };
  clumps: Clump[];
  /** Stage height that holds the whole tree, and where the ground is in it. */
  height: number;
  groundY: number;
  /** When the first growth has settled, in seconds. */
  settled: number;
}

/** A clump of overlapping rounds in three flat tones filling an ellipse, with
    leaves breaking its outline. Coordinates are absolute. */
function foliage(center: Pt, rx: number, ry: number, rand: () => number) {
  const small = Math.min(rx, ry);
  const bodies: { c: Pt; r: number }[] = [];
  const count = Math.max(7, Math.round((Math.PI * (rx + ry)) / (small * 0.95)));
  const turn = rand() * 40;
  for (let i = 0; i < count; i++) {
    const a = rad(turn + i * (360 / count) + (rand() - 0.5) * 14);
    const r = small * (0.46 + rand() * 0.14);
    bodies.push({
      c: {
        x: center.x + Math.cos(a) * (rx - r * 0.86),
        y: center.y + Math.sin(a) * (ry - r * 0.86),
      },
      r,
    });
  }
  const masses: Mass[] = [];
  const put = (tone: MassTone, c: Pt, r: number) =>
    masses.push({ tone, cx: r1(c.x), cy: r1(c.y), r: r1(r) });
  for (const b of bodies) put("shade", { x: b.c.x + 5, y: b.c.y + 7 }, b.r);
  for (const b of bodies) put("base", b.c, b.r);
  for (const b of bodies)
    if (b.c.y < center.y - ry * 0.1)
      put("light", { x: b.c.x - b.r * 0.22, y: b.c.y - b.r * 0.26 }, b.r * 0.5);

  /* Leaves round the upper rim, pointing out, a few hanging below. */
  const leaves: Leaf[] = [];
  const blades = Math.round((rx + ry) / 17);
  for (let i = 0; i < blades; i++) {
    const a = -205 + (230 * (i + 0.5 + (rand() - 0.5) * 0.5)) / blades;
    leaves.push({
      x: r1(center.x + Math.cos(rad(a)) * rx * 0.97),
      y: r1(center.y + Math.sin(rad(a)) * ry * 0.95),
      angle: r1(a + (rand() - 0.5) * 50),
      s: r1((13 + rand() * 7) / 2) / 10,
      tone: rand() < 0.3 ? 0 : rand() < 0.7 ? 1 : 2,
    });
  }
  return { masses, leaves };
}

/* ---------- where the cards go ---------- */

/** Clear air between two cards. */
const GAP = { phone: 26, pair: 28, wide: 18 } as const;
/** How far the foliage shows past its card. */
const PEEK = { phone: { x: 14, y: 20 }, pair: { x: 18, y: 24 }, wide: { x: 38, y: 34 } } as const;
/** Trunk left bare under the lowest card. */
const BARE = { phone: 84, pair: 84, wide: 96 } as const;

/**
 * Card centres, in reading order. On a wide stage the cards sit on an arc,
 * left to right, and are nudged apart where the stage is too narrow for it;
 * otherwise they stack from the top in one or two columns.
 */
function placeCards(cards: Size[], shape: Shape, width: number): Pt[] {
  const n = cards.length;
  const gap = GAP[shape];

  if (shape !== "wide") {
    const columns = shape === "pair" ? 2 : 1;
    const reach =
      columns === 2 ? Math.min(width / 4, 190) : Math.max((width - cards[0].w) / 2 - 10, 0);
    const foot = [0, 0];
    const spots = cards.map((card, i) => {
      const col = columns === 2 ? i % 2 : 0;
      const y = foot[col] + card.h / 2;
      foot[col] += card.h + gap;
      return { x: (i % 2 === 0 ? -1 : 1) * reach, y };
    });
    /* Down to the bare trunk; the shorter column hangs in the middle. */
    const tall = Math.max(...foot);
    return spots.map((p, i) => ({
      x: p.x,
      y: p.y - tall + gap - BARE[shape] + (columns === 2 ? (tall - foot[i % 2]) / 2 : 0),
    }));
  }

  const rx = Math.min(436, (width - CARD_W) / 2 - PEEK.wide.x - 12);
  /* Rounder with more room: narrower stages gain height from the nudging. */
  const ry = 212 + clamp((width - 960) / 256, 0, 1) * 58;
  const span = Math.min(100, 26 * (n - 1));
  const spots = cards.map((_, i) => {
    const phi = n === 1 ? 0 : -span + (2 * span * i) / (n - 1);
    return { x: Math.sin(rad(phi)) * rx, y: -Math.cos(rad(phi)) * ry };
  });
  const apart = separate(
    spots.map((at, i) => ({ at, size: cards[i] })),
    gap
  );
  const low = Math.max(...apart.map((p, i) => p.y + cards[i].h / 2));
  return apart.map((p) => ({ x: p.x, y: p.y - low - BARE.wide }));
}

/** Nudges boxes apart until none covers another: each overlapping pair moves
    along whichever axis needs the smaller step, half each. */
function separate(boxes: { at: Pt; size: Size }[], gap: number): Pt[] {
  const out = boxes.map(({ at }) => ({ ...at }));
  for (let pass = 0; pass < 60; pass++) {
    let moved = false;
    for (let i = 0; i < out.length; i++) {
      for (let j = i + 1; j < out.length; j++) {
        const a = out[i];
        const b = out[j];
        const overX = (boxes[i].size.w + boxes[j].size.w) / 2 + gap - Math.abs(b.x - a.x);
        const overY = (boxes[i].size.h + boxes[j].size.h) / 2 + gap - Math.abs(b.y - a.y);
        if (overX <= 0.5 || overY <= 0.5) continue;
        moved = true;
        const axis = overX < overY ? "x" : "y";
        const step = (Math.min(overX, overY) / 2) * (b[axis] >= a[axis] ? 1 : -1);
        a[axis] -= step;
        b[axis] += step;
      }
    }
    if (!moved) break;
  }
  return out;
}

/* ---------- the tree ---------- */

/** Grows the whole tree for these topics on a stage this wide. */
export function growTree(topics: ExplorerTopic[], width: number): TreeModel {
  const shape = shapeFor(width);
  const rand = seeded(topics.map((t) => t.guides.map((g) => g.slug).join()).join("|"));
  const cards = topics.map((topic) => cardSize(topic, shape, width));
  const spots = placeCards(cards, shape, width);
  const peek = PEEK[shape];

  const clumps: Clump[] = topics.map((topic, index) => {
    const center = spots[index];
    const card = cards[index];
    const side = center.x < 0 ? -1 : 1;
    return {
      topic: topic.key,
      index,
      side,
      center,
      card,
      /* Into the lower part of the clump, so the foliage hides the tip. */
      stalk: { x: center.x - side * card.w * 0.2, y: center.y + card.h * 0.4 },
      ...foliage(center, card.w / 2 + peek.x, card.h / 2 + peek.y, rand),
      delay: 0,
      phase: r1(-rand() * 8),
    };
  });

  /* ---------- trunk ---------- */

  const highest = Math.min(...clumps.map((c) => c.stalk.y));
  const trunkH = shape === "wide" ? Math.min(200, -highest * 0.62) : -highest + 6;
  const [w0, w1] = shape === "wide" ? [52, 24] : [44, 12];
  const trunkCurve: Cubic = [
    { x: 0, y: 0 },
    { x: -8, y: -trunkH * 0.36 },
    { x: 9, y: -trunkH * 0.7 },
    { x: 2, y: -trunkH },
  ];
  const trunkWidth = (t: number) => w0 + (w1 - w0) * t;

  /* Bark: a shaded side and a few lines of grain, all following the trunk. */
  const along = (k: number, t0: number, t1: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 10; i++) {
      const t = t0 + ((t1 - t0) * i) / 10;
      const p = point(trunkCurve, t);
      const d = tangent(trunkCurve, t);
      const half = trunkWidth(t) / 2;
      pts.push(fmt({ x: p.x - d.y * half * k, y: p.y + d.x * half * k }));
    }
    return pts;
  };
  const grain = [along(-0.42, 0.04, 0.62), along(0.12, 0.16, 0.94), along(0.55, 0.02, 0.4)].map(
    (pts) => `M${pts.join("L")}`
  );
  const shade = `M${along(0.98, 0, 1).join("L")}L${along(0.4, 0, 1).reverse().join("L")}Z`;

  /* Roots flaring into the ground. */
  const roots = (
    [
      [-1, 102, 80, 19],
      [-1, 126, 48, 14],
      [1, 98, 88, 19],
      [1, 122, 52, 14],
    ] as const
  ).map(([side, phi, length, thick]) => {
    const start = { x: side * 14, y: -16 };
    const end = move(start, heading(side * phi), length);
    end.y = Math.min(end.y, 12);
    return outline(curve(start, end, side * (phi - 36), side * phi, 0.42), thick, 2, 0);
  });

  /* ---------- limbs ---------- */

  /* Lowest clump first: it leaves the trunk lowest, and grows first. */
  const rising = [...clumps].sort((a, b) => b.stalk.y - a.stalk.y);
  const limbs: Limb[] = rising.map((clump, rank) => {
    const climb = rank / Math.max(rising.length - 1, 1);
    const end = clump.stalk;
    const t = shape === "wide" ? 0.56 + 0.4 * climb : clamp((-end.y - 40) / trunkH, 0.12, 0.96);
    const at = point(trunkCurve, t);
    const start = { x: at.x + clump.side * trunkWidth(t) * 0.16, y: at.y };
    const chord = phiOf(sub(end, start));
    const phiA = clump.side * clamp(Math.abs(chord) + 22, 24, 84);
    const guides = topics[clump.index].guides.length;
    const delay = r1((0.2 + climb * 0.3) * 100) / 100;
    clump.delay = r1((delay + 0.25) * 100) / 100;
    return {
      topic: clump.topic,
      d: outline(
        curve(start, end, phiA, chord * 0.7, 0.4),
        Math.min(trunkWidth(t) * 0.62, 12 + guides * 2.4),
        6,
        0.55
      ),
      base: start,
      delay,
    };
  });

  const top = Math.min(...clumps.map((c) => c.center.y - c.card.h / 2 - peek.y));
  const height = Math.round(-top + 22 + 36);

  return {
    shape,
    trunk: outline(trunkCurve, w0, w1, 0.42),
    limbs,
    roots,
    grain,
    shade,
    ground: { cx: 0, cy: 6, rx: 176, ry: 14 },
    clumps,
    height,
    groundY: height - 36,
    settled: Math.max(...clumps.map((c) => c.delay)) + 1.1,
  };
}
