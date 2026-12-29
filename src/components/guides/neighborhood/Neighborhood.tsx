"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FileText,
  List,
  Route,
  Signpost,
} from "lucide-react";

import { GuideFreshness } from "@/components/shared/GuideFreshness";
import { arrivalStops } from "@/data/arrival-stops";
import { Link } from "@/i18n/navigation";
import type { GuideTarget } from "@/components/hubs/LifestyleGuides";
import type { ExplorerTopic } from "@/lib/guide-tree-server";
import type { GuideDocument } from "@/types";

import { buildings, objectIcons } from "./catalog";
import { Stage, type NeighborhoodPin } from "./Stage";
import styles from "./neighborhood.module.css";

type Theme = (typeof buildings)[number];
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

function Papers({ items }: { items: GuideDocument[] }) {
  const t = useTranslations("neighborhood");
  if (!items.length) return null;
  return (
    <section className={styles.papers}>
      <h3>{t("prepare")}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <FileText aria-hidden="true" />
            <span>
              {item.label}
              {item.optional && <small> · {t("optional")}</small>}
            </span>
          </li>
        ))}
      </ul>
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
  const category = useTranslations("categories");
  const fmt = useFormatter();
  const guidesCopy = useTranslations("hubs.explorer");
  const [route, setRoute] = useState(false);
  const [stopIndex, setStopIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number>();
  const drawer = useRef<HTMLDivElement>(null);
  const workspace = useRef<HTMLDivElement>(null);
  const focusDrawer = useRef(false);
  const districts = useMemo(
    () =>
      buildings.map((building) => ({
        ...building,
        guides: topics.find(({ key }) => key === building.key)?.guides ?? [],
      })),
    [topics]
  );

  const districtIndex = districts.findIndex(({ key }) => key === target.topic);
  const district = districts[districtIndex];
  const guideIndex = district?.guides.findIndex(({ slug }) => slug === target.guide) ?? -1;
  const guide = district?.guides[guideIndex];
  const plan = arrivalStops.flatMap((stop) => {
    const building = districts.find((entry) => entry.guides.some(({ slug }) => slug === stop.slug));
    const article = building?.guides.find(({ slug }) => slug === stop.slug);
    if (!building || !article) return [];
    const source = stop.task ? article.children.find(({ slug }) => slug === stop.task) : article;
    const papers = source?.documents.filter(({ id }) => stop.documents.includes(id)) ?? [];
    return [{ ...stop, building, article, papers }];
  });
  const chosenStop = stopIndex === null ? undefined : plan[stopIndex];
  const stop = route && chosenStop?.building.key === target.topic ? chosenStop : undefined;
  const plannedIndex = stop
    ? district?.guides.findIndex(({ slug }) => slug === stop.slug)
    : undefined;
  const objectName = (slug: string) =>
    objectIcons.has(slug) ? t(`objects.${slug}.name`) : t("open");
  const buildingName = (theme: Theme) => t(`buildings.${theme.theme}.name`);
  const linked = district
    ? (hoverIndex ?? (guideIndex >= 0 ? guideIndex : plannedIndex))
    : hoverIndex;
  const choose = (next: GuideTarget, focus: "drawer" | "scene" | "stay" = "drawer") => {
    setHoverIndex(undefined);
    focusDrawer.current = focus === "drawer";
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
    if (!entry?.guides.length) return;
    const first = route ? plan.findIndex((point) => point.building.key === entry.key) : -1;
    if (first >= 0) {
      showStop(first);
      return;
    }
    setStopIndex(null);
    choose({ topic: entry.key, guide: null }, fromScene ? "scene" : "drawer");
  }

  function openGuide(index: number) {
    const article = district?.guides[index];
    if (article) choose({ topic: district.key, guide: article.slug });
  }

  useEffect(() => {
    if (!focusDrawer.current) return;
    focusDrawer.current = false;
    drawer.current?.scrollTo({ top: 0 });
    const heading = drawer.current?.querySelector("h2");
    heading?.focus({ preventScroll: true });
    if (window.matchMedia("(max-width: 860px)").matches)
      heading?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }, [target, stopIndex]);

  const pins: NeighborhoodPin[] = district
    ? district.guides.map((article, index) => {
        const Icon = objectIcons.get(article.slug) ?? FileText;
        return {
          key: article.slug,
          label: objectIcons.has(article.slug) ? t(`objects.${article.slug}.label`) : article.label,
          accessibleLabel: article.title,
          Icon,
          color: district.color,
          tint: district.tint,
          planned: index === plannedIndex,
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

  const guideRow = (
    article: (typeof districts)[number]["guides"][number],
    index: number,
    showCount = true
  ) => (
    <DrawerRow
      key={article.slug}
      title={article.title}
      detail={
        showCount
          ? `${objectName(article.slug)} · ${
              article.children.length
                ? guidesCopy("guides", { count: article.children.length })
                : guidesCopy("minutes", { count: article.readingTime })
            }`
          : objectName(article.slug)
      }
      Icon={objectIcons.get(article.slug) ?? FileText}
      theme={district}
      linked={linked === index}
      pick={() => openGuide(index)}
      hover={(focused) => setHoverIndex(focused ? index : undefined)}
    />
  );

  return (
    <div ref={workspace} className={styles.workspace}>
      <Stage
        districts={districts}
        active={districtIndex < 0 ? null : districtIndex}
        selected={guideIndex}
        focus={district ? linked : undefined}
        title={district ? buildingName(district) : t("town")}
        hint={district ? t(`buildings.${district.theme}.hint`) : ""}
        pins={pins}
        route={route}
        onSelect={(index) => (district ? openGuide(index) : openBuilding(index, true))}
        onHover={setHoverIndex}
        onTown={() => showTown("stay")}
        onUnavailable={onUnavailable}
      />
      <aside
        className={styles.cabinet}
        style={palette(district)}
        data-theme={district?.theme ?? "street"}
        aria-label={t("directory")}
      >
        <div className={styles.sign}>
          <Signpost aria-hidden="true" />
          {district ? t(`buildings.${district.theme}.station`) : t(route ? "arrival" : "directory")}
        </div>
        <div className={styles.toolbar}>{toolbar}</div>
        <div className={styles.drawer} ref={drawer}>
          {guide && district ? (
            <>
              <BackButton
                label={
                  stop
                    ? t("stop", {
                        current: (stopIndex ?? 0) + 1,
                        total: plan.length,
                        building: buildingName(district),
                      })
                    : buildingName(district)
                }
                onClick={() => choose({ topic: district.key, guide: null })}
              />
              <header className={styles.sheet}>
                <div className={styles.overline}>{objectName(guide.slug)}</div>
                <h2 tabIndex={-1}>{guide.title}</h2>
                <p>{guide.summary}</p>
                <Link className={styles.read} href={guide.href}>
                  {t("open")} <ArrowUpRight aria-hidden="true" />
                </Link>
              </header>
              <Papers items={guide.documents} />
              <h3 className={styles.collection}>{t("sections")}</h3>
              <ul className={styles.sections}>
                {guide.children.map((task) => (
                  <li key={task.slug}>
                    <Link href={task.href}>{task.title}</Link>
                  </li>
                ))}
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
              <Papers items={stop.papers} />
              <div className={styles.rows}>
                {guideRow(stop.article, district.guides.indexOf(stop.article), false)}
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
                {district.guides.map((article, index) => guideRow(article, index))}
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
                    entry.guides.length > 0 && (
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
