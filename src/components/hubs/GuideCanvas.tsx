"use client";

// ============================================
// Atlas Munich – the guide tree (the "Tree" view, and the default)
//
// Every guide hangs on the tree from the start: a limb per topic, and at the
// end of each a card listing that topic's guides, each one a link straight to
// its page. Nothing opens, zooms or has to be found first. An earlier version
// grew a topic's guides, then a guide's steps, as you clicked, which put
// three clicks between a reader and the page they came for.
//
// Decisions worth keeping:
//
// 1. Geometry is pure and seeded (guide-canvas-layout.ts). It lays the cards
//    out first and grows the tree to fit them, in real pixels, so labels
//    never shrink and never overlap.
//
// 2. The SVG is decoration (aria-hidden) and renders on the client only. The
//    cards are plain HTML over it: headings, lists and links, all of them in
//    the prerendered page.
//
// 3. All motion is CSS. The first time the tree scrolls into view it grows
//    from the ground; the cards do not wait for it. After that the clumps
//    sway, and the one under the pointer rustles and lights its limb.
//
// 4. The stage's height is known before the browser measures anything (one
//    per shape, picked by container query), so nothing below it jumps.
// ============================================

import * as React from "react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { CATEGORY_ACCENTS } from "@/lib/category-accents";
import type { ExplorerTopic } from "@/lib/guide-tree-server";
import type { CategoryKey } from "@/types";
import type { GuideTarget } from "./LifestyleGuides";
import { BLADE, LeafGlyph, OVATE } from "./tree-art";
import { CARD, growTree, type Clump, type Limb } from "./guide-canvas-layout";

/** The tree as prerendered, before the stage is measured. */
const FIRST_WIDTH = 1216;

export function GuideCanvas({
  topics,
  target,
}: {
  topics: ExplorerTopic[];
  /** The topic or guide the URL hash points at. */
  target: GuideTarget;
}) {
  const t = useTranslations("hubs.explorer");
  const stageRef = React.useRef<HTMLDivElement>(null);
  const [width, setWidth] = React.useState(FIRST_WIDTH);
  const [mounted, setMounted] = React.useState(false);
  const [grown, setGrown] = React.useState(false);
  const [settled, setSettled] = React.useState(false);
  const [inView, setInView] = React.useState(true);
  const [hover, setHover] = React.useState<CategoryKey | null>(null);

  const model = React.useMemo(() => growTree(topics, width), [topics, width]);

  /* One height per shape. The arc is tallest where it is narrowest. */
  const heights = React.useMemo(() => {
    const at = (w: number) => growTree(topics, w).height;
    return { phone: at(360), pair: at(720), wide: Math.max(at(900), at(1024), at(FIRST_WIDTH)) };
  }, [topics]);
  const groundY = heights[model.shape] - (model.height - model.groundY);

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    setMounted(true);
    const measure = () => setWidth(stage.clientWidth);
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    return () => resize.disconnect();
  }, []);

  const growth = model.settled;
  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer = 0;
    let begun = false;
    /* Two frames, so the ungrown tree is painted once and the growth
       really transitions from it. */
    const begin = () => {
      if (begun) return;
      begun = true;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setGrown(true);
          timer = window.setTimeout(() => setSettled(true), reduced ? 0 : growth * 1000);
        })
      );
    };

    if (reduced || !("IntersectionObserver" in window)) {
      begin();
      return () => window.clearTimeout(timer);
    }
    /* Any sliver counts: on a phone the tree is taller than the screen. */
    const seen = new IntersectionObserver((entries) => {
      const visible = entries.some((entry) => entry.isIntersecting);
      setInView(visible);
      if (visible) begin();
    });
    seen.observe(stage);
    return () => {
      seen.disconnect();
      window.clearTimeout(timer);
    };
  }, [growth]);

  /* What is lit: the pointer's topic, or the one the link in pointed at. */
  const lit = hover ?? target.topic;
  const topicOf = (key: CategoryKey) => topics.find((topic) => topic.key === key)!;

  const point = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const clump = (event.target as Element).closest?.("[data-clump]");
    setHover((clump?.getAttribute("data-clump") as CategoryKey | undefined) ?? null);
  };

  return (
    <nav aria-label={t("label")} className="gc @container">
      <div
        ref={stageRef}
        data-grown={grown || undefined}
        data-settled={settled || undefined}
        data-paused={!inView || undefined}
        onPointerOver={point}
        onPointerLeave={() => setHover(null)}
        style={
          {
            "--h-phone": `${heights.phone}px`,
            "--h-pair": `${heights.pair}px`,
            "--h-wide": `${heights.wide}px`,
          } as React.CSSProperties
        }
        className="gc-stage relative h-(--h-phone) overflow-hidden @[560px]:h-(--h-pair) @[900px]:h-(--h-wide)"
      >
        {mounted && (
          <svg aria-hidden="true" focusable="false" className="absolute inset-0 h-full w-full">
            <defs>
              <path id="gc-blade" d={BLADE} />
              <path id="gc-ovate" d={OVATE} />
            </defs>
            <g transform={`translate(${width / 2} ${groundY})`}>
              <ellipse className="gc-ground" {...model.ground} />
              <g className="gc-grow gc-rise" style={origin(0, 0, 0)}>
                {model.roots.map((d, i) => (
                  <path key={i} className="gc-wood" d={d} />
                ))}
                <path className="gc-wood" d={model.trunk} />
                <path className="gc-shade" d={model.shade} />
                {model.grain.map((d, i) => (
                  <path key={i} className="gc-grain" d={d} />
                ))}
                {model.limbs.map((limb) => (
                  <LimbArt key={limb.topic} limb={limb} lit={limb.topic === lit} />
                ))}
              </g>
              {model.clumps.map((clump) => (
                <g
                  key={clump.topic}
                  data-clump={clump.topic}
                  data-hot={lit === clump.topic || undefined}
                  className="gc-clump"
                  style={{
                    ...paint(clump.topic),
                    transformOrigin: `${r2(clump.stalk.x)}px ${r2(clump.stalk.y)}px`,
                  }}
                >
                  <g className="gc-pop" style={origin(clump.center.x, clump.center.y, clump.delay)}>
                    <g
                      className="gc-sway"
                      style={
                        {
                          transformOrigin: `${r2(clump.stalk.x)}px ${r2(clump.stalk.y)}px`,
                          "--phase": `${clump.phase}s`,
                        } as React.CSSProperties
                      }
                    >
                      <ClumpBody clump={clump} />
                    </g>
                  </g>
                </g>
              ))}
            </g>
          </svg>
        )}

        {model.clumps.map((clump) => (
          <TopicCard
            key={clump.topic}
            topic={topicOf(clump.topic)}
            clump={clump}
            row={CARD.row[model.shape]}
            left={width / 2 + clump.center.x - clump.card.w / 2}
            top={groundY + clump.center.y - clump.card.h / 2}
            target={target}
          />
        ))}
      </div>
    </nav>
  );
}

/* ---------- a topic's card ---------- */

function TopicCard({
  topic,
  clump,
  row,
  left,
  top,
  target,
}: {
  topic: ExplorerTopic;
  clump: Clump;
  /** Height of one guide's row. */
  row: number;
  left: number;
  top: number;
  target: GuideTarget;
}) {
  const accent = CATEGORY_ACCENTS[topic.key];
  const pointed = target.topic === topic.key && !target.guide;
  return (
    <section
      aria-labelledby={`tree-${topic.key}`}
      data-clump={topic.key}
      data-topic={topic.key}
      className={cn(
        "gc-card absolute left-0 top-0 rounded-[1.25rem] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.05),0_10px_26px_-12px_rgb(0_0_0/0.28)] ring-1 ring-zinc-900/[0.06] dark:shadow-none dark:ring-border",
        pointed && "ring-2 ring-(--hue) dark:ring-(--hue)"
      )}
      style={
        {
          ...paint(topic.key),
          width: clump.card.w,
          height: clump.card.h,
          padding: CARD.pad,
          transform: `translate(${Math.round(left)}px, ${Math.round(top)}px)`,
          "--in": `${r2(0.1 + clump.index * 0.05)}s`,
        } as React.CSSProperties
      }
    >
      <h2
        id={`tree-${topic.key}`}
        style={{ height: CARD.head }}
        className={cn(
          "flex items-center px-2.5 font-display text-[15px] font-bold tracking-tight",
          accent.acc
        )}
      >
        <span className="truncate">{topic.title}</span>
      </h2>
      <ul>
        {topic.guides.map((guide) => (
          <li key={guide.slug}>
            <Link
              href={guide.href}
              title={guide.title}
              data-guide={guide.slug}
              style={{ height: row }}
              className={cn(
                "group flex items-center gap-2 rounded-2xl px-2.5 text-sm font-semibold text-zinc-800 outline-none transition-colors duration-200 hover:bg-(--pale) focus-visible:ring-2 focus-visible:ring-zellige/50 dark:text-zinc-100",
                target.guide === guide.slug && "bg-(--pale)"
              )}
            >
              <LeafGlyph
                className={cn("h-4 w-4 shrink-0 transition-transform duration-300", accent.acc)}
              />
              <span className="truncate">{guide.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- drawing ---------- */

const r2 = (v: number) => Math.round(v * 100) / 100;

const origin = (x: number, y: number, delay: number) =>
  ({
    transformOrigin: `${r2(x)}px ${r2(y)}px`,
    "--d": `${delay}s`,
  }) as React.CSSProperties;

const paint = (topic: CategoryKey) =>
  ({
    "--hue": CATEGORY_ACCENTS[topic].line,
    "--pale": CATEGORY_ACCENTS[topic].pale,
  }) as React.CSSProperties;

function LimbArt({ limb, lit }: { limb: Limb; lit: boolean }) {
  return (
    <g className="gc-grow" style={origin(limb.base.x, limb.base.y, limb.delay)}>
      <path className="gc-wood" data-lit={lit || undefined} d={limb.d} style={paint(limb.topic)} />
    </g>
  );
}

/** A clump never changes once grown, so hovering does not redraw it. */
const ClumpBody = React.memo(function ClumpBody({ clump }: { clump: Clump }) {
  return (
    <>
      {clump.masses.map((mass, i) => (
        <circle
          key={i}
          className="gc-mass"
          data-tone={mass.tone}
          cx={mass.cx}
          cy={mass.cy}
          r={mass.r}
        />
      ))}
      {clump.leaves.map((leaf, i) => (
        <use
          key={i}
          href={i % 3 === 1 ? "#gc-ovate" : "#gc-blade"}
          className="gc-foliage"
          data-tone={leaf.tone}
          transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle}) scale(${leaf.s})`}
        />
      ))}
    </>
  );
});
