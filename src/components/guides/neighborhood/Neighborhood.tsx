"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { track } from "@vercel/analytics";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  List,
  MessageSquareText,
  Route,
  Signpost,
} from "lucide-react";

import { GuideFreshness } from "@/components/shared/GuideFreshness";
import { arrivalStops } from "@/data/arrival-stops";
import { Link } from "@/i18n/navigation";
import type { GuideTarget } from "@/components/hubs/LifestyleGuides";
import { useChecklistOverview, useGuideChecklist, type ChecklistProgress } from "@/lib/checklist";
import { isGuideAskSlug } from "@/lib/guide-ask";
import { neededPapers } from "@/lib/guide-text";
import type { ExplorerGuide, ExplorerTopic } from "@/lib/guide-tree-server";
import type { GuideDocument } from "@/types";

import { buildings, objectIcons, stationIds } from "./catalog";
import { GuideReplySlip } from "./GuideReplySlip";
import { Stage, type NeighborhoodPin } from "./Stage";
import styles from "./neighborhood.module.css";

type Theme = Pick<(typeof buildings)[number], "theme" | "color" | "tint">;
const palette = (theme?: Theme) =>
  theme ? ({ "--topic": theme.color, "--tint": theme.tint } as React.CSSProperties) : undefined;

function DrawerRow({
  title,
  detail,
  Icon,
  number,
  theme,
  linked,
  pick,
  hover,
}: {
  title: string;
  detail: string;
  Icon?: typeof FileText;
  number?: number;
  theme: Theme;
  linked?: boolean;
  pick(): void;
  hover?(focused: boolean): void;
}) {
  return (
    <button
      type="button"
      className={styles.row}
      style={palette(theme)}
      data-linked={linked ? "" : undefined}
      onClick={pick}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") hover?.(true);
      }}
      onPointerLeave={() => hover?.(false)}
      onFocus={() => hover?.(true)}
      onBlur={() => hover?.(false)}
    >
      <span className={styles.marker} aria-hidden="true">
        {number ?? (Icon && <Icon />)}
      </span>
      <span>
        <strong>{title}</strong>
        <small>{detail}</small>
      </span>
      <ChevronRight className={styles.rowChevron} aria-hidden="true" />
    </button>
  );
}

function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className={styles.breadcrumb} onClick={onClick}>
      <ChevronLeft aria-hidden="true" />
      {label}
    </button>
  );
}

function Papers({
  guide,
  items = guide.documents,
  placement,
  theme,
}: {
  guide: ExplorerGuide;
  items?: GuideDocument[];
  placement: "map" | "route";
  theme: Theme["theme"];
}) {
  const t = useTranslations("neighborhood");
  const ask = useTranslations("guideAsk");
  const headingId = useId();
  const [slipOpen, setSlipOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const { ticks, toggle } = useGuideChecklist(
    guide.slug,
    guide.documents.map(({ id }) => id)
  );
  const slug = guide.slug;
  if (slipOpen && isGuideAskSlug(slug)) {
    return (
      <GuideReplySlip
        guide={guide}
        slug={slug}
        items={items}
        ticks={ticks}
        placement={placement}
        title={t(`slip.forms.${theme}`)}
        close={() => {
          setSlipOpen(false);
          requestAnimationFrame(() => opener.current?.focus());
        }}
      />
    );
  }
  if (!items.length && !isGuideAskSlug(slug)) return null;
  const counted = neededPapers({ dossier: { documents: items } });
  const done = counted.filter((id) => ticks.has(id)).length;

  return (
    <section className={styles.papers} data-preparation tabIndex={-1} aria-labelledby={headingId}>
      <div className={styles.paperHeading}>
        <h3 id={headingId}>{t("prepare")}</h3>
        {items.length > 0 && (
          <span aria-live="polite">{ask("progress", { done, total: counted.length })}</span>
        )}
      </div>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <label>
              <input
                type="checkbox"
                checked={ticks.has(item.id)}
                onChange={() => toggle(item.id)}
              />
              <span>
                {item.label}
                {item.optional && <small> · {t("optional")}</small>}
                {item.note && <small className={styles.paperNote}>{item.note}</small>}
              </span>
            </label>
          </li>
        ))}
      </ul>
      {isGuideAskSlug(slug) && (
        <button
          ref={opener}
          type="button"
          className={styles.slipTab}
          onClick={() => {
            track("guide_ask_open", { guide: slug, placement });
            setSlipOpen(true);
          }}
        >
          <MessageSquareText aria-hidden="true" /> {t("slip.open")}
        </button>
      )}
    </section>
  );
}

export function Neighborhood({
  topics,
  target,
  onTarget,
  onUnavailable,
  toolbar,
}: {
  topics: ExplorerTopic[];
  target: GuideTarget;
  onTarget(target: GuideTarget): void;
  onUnavailable(): void;
  toolbar: React.ReactNode;
}) {
  const t = useTranslations("neighborhood");
  const tm = useTranslations("mobile");
  const category = useTranslations("categories");
  const ask = useTranslations("guideAsk");
  const fmt = useFormatter();
  const guidesCopy = useTranslations("hubs.explorer");
  const [route, setRoute] = useState(false);
  const [stopIndex, setStopIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number>();
  const [sheetState, setSheetState] = useState<"peek" | "half" | "full">("half");
  const cabinetRef = useRef<HTMLElement>(null);
  const sheetDrag = useRef<{
    pointerId: number;
    startY: number;
    startOffset: number;
    lastY: number;
    lastTime: number;
    velocityY: number;
    offsets: { full: number; half: number; peek: number };
    currentOffset: number;
    moved: boolean;
  } | null>(null);
  const suppressSheetClickUntil = useRef(0);
  const drawer = useRef<HTMLDivElement>(null);
  const workspace = useRef<HTMLDivElement>(null);
  const focusDrawer = useRef<"drawer" | "checklist" | false>(false);

  const districts = useMemo(
    () =>
      buildings.map((building) => {
        const topicGuides = topics.find(({ key }) => key === building.key)?.guides ?? [];
        const bySlug = new Map(
          topicGuides
            .flatMap((entry) => [entry, ...entry.children])
            .map((entry) => [entry.slug, entry])
        );
        const stations = building.stations.flatMap((station) => {
          const guides = station.guides
            .map((slug) => bySlug.get(slug))
            .filter((entry): entry is ExplorerGuide => Boolean(entry));
          return guides.length ? [{ ...station, guides }] : [];
        });
        return { ...building, guides: topicGuides, stations };
      }),
    [topics]
  );

  const allGuides = useMemo(
    () => districts.flatMap(({ stations }) => stations.flatMap(({ guides }) => guides)),
    [districts]
  );
  const { progress, resume } = useChecklistOverview(allGuides);
  const nextEntry = resume
    ? districts
        .flatMap((building) =>
          building.stations.flatMap((entry) =>
            entry.guides.map((article) => ({ building, article }))
          )
        )
        .find(({ article }) => article.slug === resume)
    : undefined;

  const progressLabel = (slug: string) => {
    const value = progress[slug];
    return value ? ask("progress", { done: value.done, total: value.total }) : null;
  };
  const stationProgress = (
    entry: (typeof districts)[number]["stations"][number]
  ): ChecklistProgress | undefined => {
    if (entry.guides.length === 1) return progress[entry.guides[0].slug];
    const started = entry.guides.flatMap((article) => {
      const value = progress[article.slug];
      return value ? [value] : [];
    });
    if (!started.length) return undefined;
    return {
      done: started.reduce((sum, item) => sum + item.done, 0),
      total: started.reduce((sum, item) => sum + item.total, 0),
    };
  };
  const stationProgressLabel = (entry: (typeof districts)[number]["stations"][number]) => {
    const value = stationProgress(entry);
    return value ? ask("progress", { done: value.done, total: value.total }) : null;
  };

  const districtIndex = districts.findIndex(({ key }) => key === target.topic);
  const district = districts[districtIndex];
  const stationIndex = district
    ? district.stations.findIndex(
        (entry) =>
          entry.id === target.guide || entry.guides.some((article) => article.slug === target.guide)
      )
    : -1;
  const station = district?.stations[stationIndex];
  const guide = station?.guides.find((article) => article.slug === target.guide);
  const groupedStation = station && !guide && station.guides.length > 1 ? station : undefined;

  const related =
    guide?.relatedSlugs.flatMap((slug) => {
      for (const building of districts) {
        const direct = building.stations
          .flatMap((entry) => entry.guides)
          .find((article) => article.slug === slug);
        if (direct) return [{ building, article: direct }];
        const overview = building.guides.find((article) => article.slug === slug);
        if (overview?.children[0]) return [{ building, article: overview.children[0] }];
      }
      return [];
    }) ?? [];

  const plan = arrivalStops.flatMap((stop) => {
    const building = districts.find((entry) => entry.guides.some(({ slug }) => slug === stop.slug));
    const article = building?.guides.find(({ slug }) => slug === stop.slug);
    if (!building || !article) return [];
    const source = article.children.find(({ slug }) => slug === stop.task) ?? article;
    const stopStationIndex = building.stations.findIndex((entry) =>
      entry.guides.some(({ slug }) => slug === source.slug)
    );
    const papers = source.documents.filter(({ id }) => stop.documents.includes(id));
    return [{ ...stop, building, article, source, stopStationIndex, papers }];
  });
  const chosenStop = stopIndex === null ? undefined : plan[stopIndex];
  const stop = route && chosenStop?.building.key === target.topic ? chosenStop : undefined;
  const plannedIndex = stop && stop.stopStationIndex >= 0 ? stop.stopStationIndex : undefined;

  const objectName = (id: string) => (stationIds.has(id) ? t(`objects.${id}.name`) : t("open"));
  const objectLabel = (id: string, fallback: string) =>
    stationIds.has(id) ? t(`objects.${id}.label`) : fallback;
  const buildingName = (theme: Theme) => t(`buildings.${theme.theme}.name`);
  const linked = district
    ? (hoverIndex ?? (stationIndex >= 0 ? stationIndex : plannedIndex))
    : hoverIndex;

  const choose = (
    next: GuideTarget,
    focus: "drawer" | "checklist" | "scene" | "stay" = "drawer"
  ) => {
    setHoverIndex(undefined);
    focusDrawer.current = focus === "drawer" || focus === "checklist" ? focus : false;
    onTarget(next);
    if (focus === "scene") {
      const stage = workspace.current?.querySelector<HTMLElement>("section[tabindex]");
      stage?.focus({ preventScroll: true });
      stage?.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  };

  function showTown(focus: "drawer" | "stay" = "drawer") {
    setStopIndex(null);
    choose({ topic: null, guide: null }, focus);
  }

  function showStop(index: number) {
    const entry = plan[index];
    if (!entry) return;
    if (entry.building.key === target.topic && !target.guide) {
      drawer.current?.querySelector("h2")?.focus({ preventScroll: true });
      drawer.current?.scrollTo({ top: 0 });
    }
    setStopIndex(index);
    choose({ topic: entry.building.key, guide: null });
  }

  function openBuilding(index: number, fromScene: boolean) {
    const entry = districts[index];
    if (!entry?.stations.length) return;
    if (sheetState === "peek") setSheetState("half");
    const first = route ? plan.findIndex((point) => point.building.key === entry.key) : -1;
    if (first >= 0) {
      showStop(first);
      return;
    }
    setStopIndex(null);
    choose({ topic: entry.key, guide: null }, fromScene ? "scene" : "drawer");
  }

  function openStation(index: number) {
    const entry = district?.stations[index];
    if (!entry) return;
    if (sheetState === "peek") setSheetState("half");
    const slug = entry.guides.length === 1 ? entry.guides[0].slug : entry.id;
    choose({ topic: district.key, guide: slug });
  }

  function cycleSheet() {
    setSheetState((current) =>
      current === "peek" ? "half" : current === "half" ? "full" : "peek"
    );
  }

  function startSheetDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    if (!window.matchMedia("(max-width: 860px)").matches) return;
    const cabinet = cabinetRef.current;
    if (!cabinet) return;
    const height = cabinet.offsetHeight;
    if (height <= 0) return;
    const offsets = {
      full: 0,
      half: Math.round(height * 0.46),
      peek: Math.max(0, height - 76),
    };
    const startOffset = offsets[sheetState];
    event.currentTarget.setPointerCapture(event.pointerId);
    cabinet.style.transition = "none";
    cabinet.style.transform = `translate3d(0, ${startOffset}px, 0)`;
    sheetDrag.current = {
      pointerId: event.pointerId,
      startY: event.clientY,
      startOffset,
      lastY: event.clientY,
      lastTime: performance.now(),
      velocityY: 0,
      offsets,
      currentOffset: startOffset,
      moved: false,
    };
  }

  function moveSheetDrag(event: React.PointerEvent<HTMLDivElement>) {
    const drag = sheetDrag.current;
    const cabinet = cabinetRef.current;
    if (!drag || !cabinet || event.pointerId !== drag.pointerId) return;
    const now = performance.now();
    const dt = now - drag.lastTime;
    if (dt > 0) {
      drag.velocityY = (event.clientY - drag.lastY) / dt;
      drag.lastY = event.clientY;
      drag.lastTime = now;
    }
    const deltaY = event.clientY - drag.startY;
    if (Math.abs(deltaY) > 6) drag.moved = true;
    const nextOffset = Math.max(0, Math.min(drag.offsets.peek, drag.startOffset + deltaY));
    drag.currentOffset = nextOffset;
    cabinet.style.transform = `translate3d(0, ${nextOffset}px, 0)`;
  }

  function endSheetDrag(event: React.PointerEvent<HTMLDivElement>, cancelled = false) {
    const drag = sheetDrag.current;
    const cabinet = cabinetRef.current;
    if (!drag || !cabinet || event.pointerId !== drag.pointerId) return;
    sheetDrag.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    cabinet.style.transition = "";
    cabinet.style.transform = "";
    suppressSheetClickUntil.current = performance.now() + 380;

    if (cancelled) return;
    if (!drag.moved) {
      cycleSheet();
      return;
    }

    const { full, half, peek } = drag.offsets;
    const vy = drag.velocityY;
    let next: "peek" | "half" | "full" = sheetState;
    if (vy < -0.35) {
      next =
        vy < -1.1 || drag.currentOffset < half * 0.85
          ? "full"
          : sheetState === "peek"
            ? "half"
            : "full";
    } else if (vy > 0.35) {
      next =
        vy > 1.1 || drag.currentOffset > (half + peek) * 0.5
          ? "peek"
          : sheetState === "full"
            ? "half"
            : "peek";
    } else {
      const projected = drag.currentOffset + vy * 120;
      const candidates: Array<["full" | "half" | "peek", number]> = [
        ["full", full],
        ["half", half],
        ["peek", peek],
      ];
      next = candidates.reduce((best, item) =>
        Math.abs(projected - item[1]) < Math.abs(projected - best[1]) ? item : best
      )[0];
    }
    setSheetState(next);
  }

  useEffect(() => {
    const requested = focusDrawer.current;
    if (!requested) return;
    focusDrawer.current = false;
    drawer.current?.scrollTo({ top: 0 });
    if (requested === "checklist") {
      const checklist = drawer.current?.querySelector<HTMLElement>("[data-preparation]");
      if (checklist) {
        checklist.focus({ preventScroll: true });
        if (!window.matchMedia("(max-width: 860px)").matches) {
          checklist.scrollIntoView({ block: "nearest", behavior: "instant" });
        }
        return;
      }
    }
    const heading = drawer.current?.querySelector("h2");
    heading?.focus({ preventScroll: true });
  }, [target, stopIndex]);

  const pins: NeighborhoodPin[] = district
    ? district.stations.map((entry, index) => {
        const primary = entry.guides[0];
        const pinProgress = stationProgress(entry);
        return {
          key: entry.id,
          label: objectLabel(entry.id, primary.label),
          accessibleLabel:
            entry.guides.length === 1 ? primary.title : objectLabel(entry.id, primary.title),
          Icon: entry.Icon,
          color: district.color,
          tint: district.tint,
          planned: index === plannedIndex,
          progress: pinProgress,
          progressLabel: stationProgressLabel(entry) ?? undefined,
        };
      })
    : districts.map((building) => {
        const numbers = route
          ? plan.flatMap((entry, index) => (entry.building.key === building.key ? [index + 1] : []))
          : [];
        const topic = category(`${building.key}.title`);
        const title = buildingName(building);
        return {
          key: building.key,
          label: topic,
          accessibleLabel: numbers.length
            ? t("routeBuildingLabel", {
                topic,
                building: title,
                stops: fmt.list(numbers.map(String)),
              })
            : t("buildingLabel", { topic, building: title }),
          Icon: building.Icon,
          color: building.color,
          tint: building.tint,
          number: numbers.length ? numbers.join("·") : undefined,
          inactive: route && numbers.length === 0,
        };
      });

  const resumeLabel = nextEntry && (
    <>
      <ClipboardList aria-hidden="true" />
      <span>
        <strong>{t("resume")}</strong>
        <small>
          {nextEntry.article.title} · {progressLabel(nextEntry.article.slug)}
        </small>
      </span>
      <ChevronRight aria-hidden="true" />
    </>
  );

  const stationRow = (entry: (typeof districts)[number]["stations"][number], index: number) => {
    const single = entry.guides.length === 1 ? entry.guides[0] : undefined;
    return (
      <DrawerRow
        key={entry.id}
        title={single ? single.title : objectLabel(entry.id, entry.guides[0].title)}
        detail={[
          objectName(entry.id),
          stationProgressLabel(entry) ??
            (single
              ? guidesCopy("minutes", { count: single.readingTime })
              : guidesCopy("guides", { count: entry.guides.length })),
        ]
          .filter(Boolean)
          .join(" · ")}
        Icon={entry.Icon}
        theme={district}
        linked={linked === index}
        pick={() => openStation(index)}
        hover={(focused) => setHoverIndex(focused ? index : undefined)}
      />
    );
  };

  return (
    <div ref={workspace} className={styles.workspace}>
      <Stage
        districts={districts}
        active={districtIndex < 0 ? null : districtIndex}
        selected={stationIndex}
        focus={district ? linked : undefined}
        title={district ? buildingName(district) : t("town")}
        hint={district ? t(`buildings.${district.theme}.hint`) : ""}
        pins={pins}
        route={route}
        onSelect={(index) => (district ? openStation(index) : openBuilding(index, true))}
        onHover={setHoverIndex}
        onTown={() => showTown("stay")}
        onUnavailable={onUnavailable}
      />
      <aside
        ref={cabinetRef}
        className={styles.cabinet}
        style={palette(district)}
        data-theme={district?.theme ?? "street"}
        data-sheet={sheetState}
        aria-label={t("directory")}
      >
        <div
          className={styles.sheetCap}
          onPointerDown={startSheetDrag}
          onPointerMove={moveSheetDrag}
          onPointerUp={(event) => endSheetDrag(event, false)}
          onPointerCancel={(event) => endSheetDrag(event, true)}
        >
          <button
            type="button"
            className={styles.sheetHandle}
            aria-label={sheetState === "full" ? tm("sheetCollapse") : tm("sheetExpand")}
            onClick={() => {
              if (performance.now() < suppressSheetClickUntil.current) return;
              cycleSheet();
            }}
          >
            <span className={styles.sheetPill} aria-hidden="true" />
          </button>
          <div className={styles.sign}>
            <Signpost aria-hidden="true" />
            {district
              ? t(`buildings.${district.theme}.station`)
              : t(route ? "arrival" : "directory")}
          </div>
        </div>
        <div className={styles.toolbar}>{toolbar}</div>
        <div className={styles.drawer} ref={drawer}>
          {guide && station && district ? (
            <>
              <BackButton
                label={
                  stop
                    ? t("stop", {
                        current: (stopIndex ?? 0) + 1,
                        total: plan.length,
                        building: buildingName(district),
                      })
                    : station.guides.length > 1
                      ? objectLabel(station.id, buildingName(district))
                      : buildingName(district)
                }
                onClick={() =>
                  choose({
                    topic: district.key,
                    guide: !stop && station.guides.length > 1 ? station.id : null,
                  })
                }
              />
              <header className={styles.sheet}>
                <div className={styles.overline}>{objectName(station.id)}</div>
                <h2 tabIndex={-1}>{guide.title}</h2>
                <p>{guide.summary}</p>
                <Link className={styles.read} href={guide.href}>
                  {t("open")} <ArrowUpRight aria-hidden="true" />
                </Link>
              </header>
              <Papers key={guide.slug} guide={guide} placement="map" theme={district.theme} />
              <h3 className={styles.collection}>{t("sections")}</h3>
              <ul className={styles.sections}>
                {guide.sections.map((entry) => (
                  <li key={entry.id}>
                    <Link href={entry.href}>{entry.title}</Link>
                  </li>
                ))}
              </ul>
              <div className={styles.source}>
                <GuideFreshness
                  verifiedAt={guide.lastVerified}
                  source={guide.primarySource}
                  initial={guide.freshness}
                />
              </div>
              {related.length > 0 && (
                <section>
                  <h3 className={styles.collection}>{ask("related")}</h3>
                  <div className={styles.rows}>
                    {related.map(({ building, article }) => (
                      <DrawerRow
                        key={article.slug}
                        title={article.title}
                        detail={buildingName(building)}
                        Icon={objectIcons.get(article.slug) ?? FileText}
                        theme={building}
                        pick={() => choose({ topic: building.key, guide: article.slug })}
                      />
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : groupedStation && district ? (
            <>
              <BackButton
                label={buildingName(district)}
                onClick={() => choose({ topic: district.key, guide: null })}
              />
              <header className={styles.sheet}>
                <div className={styles.overline}>{objectName(groupedStation.id)}</div>
                <h2 tabIndex={-1}>
                  {objectLabel(groupedStation.id, groupedStation.guides[0].title)}
                </h2>
                <p>{t(`groups.${groupedStation.id}`)}</p>
              </header>
              <h3 className={styles.collection}>
                {guidesCopy("guides", { count: groupedStation.guides.length })}
              </h3>
              <div className={styles.rows}>
                {groupedStation.guides.map((article) => (
                  <DrawerRow
                    key={article.slug}
                    title={article.title}
                    detail={[
                      progressLabel(article.slug),
                      guidesCopy("minutes", { count: article.readingTime }),
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                    Icon={groupedStation.Icon}
                    theme={district}
                    pick={() => choose({ topic: district.key, guide: article.slug })}
                  />
                ))}
              </div>
            </>
          ) : stop && district && stopIndex !== null ? (
            <>
              <BackButton label={t("allStops")} onClick={() => showTown()} />
              <header className={styles.sheet}>
                <div className={styles.overline}>
                  {t("stop", {
                    current: stopIndex + 1,
                    total: plan.length,
                    building: buildingName(district),
                  })}
                </div>
                <h2 tabIndex={-1}>{t(`stops.${stop.id}.title`)}</h2>
                <p>{t(`stops.${stop.id}.action`)}</p>
              </header>
              <Papers
                key={stop.id}
                guide={stop.source}
                placement="route"
                theme={district.theme}
                items={stop.papers}
              />
              <div className={styles.rows}>
                <DrawerRow
                  title={stop.source.title}
                  detail={[
                    stop.stopStationIndex >= 0
                      ? objectName(district.stations[stop.stopStationIndex].id)
                      : null,
                    progressLabel(stop.source.slug),
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                  Icon={objectIcons.get(stop.source.slug) ?? FileText}
                  theme={district}
                  linked={stop.stopStationIndex >= 0 && linked === stop.stopStationIndex}
                  pick={() => choose({ topic: district.key, guide: stop.source.slug })}
                  hover={(focused) =>
                    setHoverIndex(
                      focused && stop.stopStationIndex >= 0 ? stop.stopStationIndex : undefined
                    )
                  }
                />
              </div>
              <div className={styles.paging}>
                {stopIndex > 0 && (
                  <button type="button" onClick={() => showStop(stopIndex - 1)}>
                    {t("previous")}
                  </button>
                )}
                {stopIndex + 1 < plan.length ? (
                  <button type="button" onClick={() => showStop(stopIndex + 1)}>
                    {t("next")} <ChevronRight aria-hidden="true" />
                  </button>
                ) : (
                  <button type="button" onClick={() => showTown()}>
                    {t("allStops")} <List aria-hidden="true" />
                  </button>
                )}
              </div>
            </>
          ) : district ? (
            <>
              <BackButton label={t("backTown")} onClick={() => showTown()} />
              <header className={styles.sheet}>
                <div className={styles.overline}>{category(`${district.key}.title`)}</div>
                <h2 tabIndex={-1}>{buildingName(district)}</h2>
              </header>
              <h3 className={styles.collection}>{t(`buildings.${district.theme}.collection`)}</h3>
              <div className={styles.rows}>
                {district.stations.map((entry, index) => stationRow(entry, index))}
              </div>
            </>
          ) : route ? (
            <>
              <BackButton
                label={t("directory")}
                onClick={() => {
                  setRoute(false);
                  showTown();
                }}
              />
              <h2 tabIndex={-1}>{t("route")}</h2>
              <p>{t("startAnywhere")}</p>
              <ol className={styles.rows}>
                {plan.map((entry, index) => (
                  <li key={entry.slug}>
                    <DrawerRow
                      title={t(`stops.${entry.id}.title`)}
                      detail={buildingName(entry.building)}
                      number={index + 1}
                      theme={entry.building}
                      pick={() => showStop(index)}
                    />
                  </li>
                ))}
              </ol>
              <Link className={styles.source} href="/guides/first-30-days-munich">
                {t("overviewLink")}
              </Link>
            </>
          ) : (
            <>
              <h2 tabIndex={-1}>{t("where")}</h2>
              <p>{t("choose")}</p>
              {nextEntry && (
                <button
                  type="button"
                  className={styles.resumeGuide}
                  onClick={() =>
                    choose(
                      { topic: nextEntry.building.key, guide: nextEntry.article.slug },
                      "checklist"
                    )
                  }
                >
                  {resumeLabel}
                </button>
              )}
              <button
                type="button"
                className={styles.startRoute}
                onClick={() => {
                  setRoute(true);
                  showTown();
                }}
              >
                <Route aria-hidden="true" />
                <span>{t("route")}</span>
                <ChevronRight aria-hidden="true" />
              </button>
              <div className={styles.rows}>
                {districts.map(
                  (entry, index) =>
                    entry.stations.length > 0 && (
                      <DrawerRow
                        key={entry.key}
                        title={category(`${entry.key}.title`)}
                        detail={buildingName(entry)}
                        Icon={entry.Icon}
                        theme={entry}
                        linked={linked === index}
                        pick={() => openBuilding(index, false)}
                      />
                    )
                )}
              </div>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
