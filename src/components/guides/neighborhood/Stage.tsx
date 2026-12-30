"use client";

import { useEffect, useEffectEvent, useId, useLayoutEffect, useRef } from "react";
import { useFormatter, useTranslations } from "next-intl";
import {
  ChevronLeft,
  FileText,
  MapPin,
  Minus,
  Move,
  Plus,
  RotateCw,
  Route,
  Scan,
} from "lucide-react";

import type { ChecklistProgress } from "@/lib/checklist";
import type { SceneControls, SceneDistrict, ScenePoint } from "./scene";
import styles from "./neighborhood.module.css";

const cameraButtons = [
  [RotateCw, "rotate", (camera: SceneControls) => camera.rotate()],
  [Plus, "zoomIn", (camera: SceneControls) => camera.zoom(1)],
  [Minus, "zoomOut", (camera: SceneControls) => camera.zoom(-1)],
  [Scan, "reset", (camera: SceneControls) => camera.reset()],
] as const;

const offsets = [0, -26, 26, -54, 54, -82, 82, -111, 111]
  .flatMap((x) => [0, -23, 23, -47, 47, -71, 71, -96, 96, -123, 123].map((y) => ({ x, y })))
  .sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y));

interface PinLayoutCache {
  width: number;
  height: number;
  compact: boolean;
  buttons: HTMLButtonElement[];
  sizes: Map<HTMLButtonElement, { halfWidth: number; pinHeight: number }>;
}

function placePins(root: HTMLElement, cache: PinLayoutCache, points: (ScenePoint | null)[]) {
  if (!cache.width || !cache.height) {
    cache.width = root.clientWidth;
    cache.height = root.clientHeight;
    cache.compact = cache.width <= 650;
  }
  const { width, height } = cache;
  if (!width || !height) return;
  const bottomMargin = cache.compact ? 94 : 58;
  const pins = cache.buttons.length
    ? cache.buttons
    : (cache.buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("button")));

  const visible: { pin: HTMLButtonElement; point: ScenePoint }[] = [];
  const unmeasured: HTMLButtonElement[] = [];

  for (let index = 0; index < pins.length; index++) {
    const pin = pins[index];
    const point = points[index];
    const offscreen =
      !point || point.x < -24 || point.x > width + 24 || point.y < -15 || point.y > height + 38;
    if (pin.hidden !== offscreen) pin.hidden = offscreen;
    if (offscreen) {
      if (pin.hasAttribute("data-positioned")) pin.removeAttribute("data-positioned");
      continue;
    }
    visible.push({ pin, point });
    if (!cache.sizes.has(pin)) unmeasured.push(pin);
  }

  for (const pin of unmeasured) {
    const w = pin.offsetWidth;
    const h = pin.offsetHeight;
    if (w > 0 && h > 0) {
      cache.sizes.set(pin, { halfWidth: w / 2, pinHeight: h });
    }
  }

  const sizes = visible.map(({ pin, point }) => {
    const cached = cache.sizes.get(pin);
    return {
      pin,
      point,
      halfWidth: cached ? cached.halfWidth : 56,
      pinHeight: cached ? cached.pinHeight : 44,
    };
  });
  sizes.sort((a, b) => b.halfWidth - a.halfWidth);
  const placed: { x: number; y: number; halfWidth: number; pinHeight: number }[] = [];
  for (const { pin, point, halfWidth, pinHeight } of sizes) {
    let x = point.x;
    let y = point.y;
    for (const offset of offsets) {
      const candidateX = Math.max(halfWidth + 6, Math.min(width - halfWidth - 6, x + offset.x));
      const candidateY = Math.max(pinHeight + 54, Math.min(height - bottomMargin, y + offset.y));
      if (
        placed.some(
          (other) =>
            Math.abs(other.x - candidateX) < other.halfWidth + halfWidth + 4 &&
            candidateY > other.y - other.pinHeight - 4 &&
            candidateY - pinHeight < other.y + 4
        )
      ) {
        continue;
      }
      x = candidateX;
      y = candidateY;
      break;
    }
    placed.push({ x, y, halfWidth, pinHeight });
    const deltaX = point.x - x;
    const deltaY = point.y + 11 - y;
    pin.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0) translate(-50%, -100%)`;
    pin.style.zIndex = String(Math.round((1 - point.depth) * 100));
    pin.style.setProperty("--stem-length", `${Math.hypot(deltaX, deltaY)}px`);
    pin.style.setProperty("--stem-angle", `${Math.atan2(-deltaX, deltaY)}rad`);
    if (!pin.hasAttribute("data-positioned")) pin.setAttribute("data-positioned", "");
  }
}

export interface NeighborhoodPin {
  key: string;
  label: string;
  accessibleLabel: string;
  Icon?: typeof MapPin;
  color: string;
  tint: string;
  number?: string;
  planned?: boolean;
  inactive?: boolean;
  progress?: ChecklistProgress;
  progressLabel?: string;
}

export function Stage({
  districts,
  active,
  focus,
  selected,
  title,
  hint,
  pins,
  route,
  onSelect,
  onHover,
  onTown,
  onUnavailable,
  mobileFooter,
}: {
  districts: readonly SceneDistrict[];
  active: number | null;
  focus: number | undefined;
  selected: number;
  title: string;
  hint: string;
  pins: readonly NeighborhoodPin[];
  route: boolean;
  onSelect(index: number): void;
  onHover(index?: number): void;
  onTown(): void;
  onUnavailable(): void;
  mobileFooter?: React.ReactNode;
}) {
  const t = useTranslations("neighborhood");
  const format = useFormatter();
  const id = useId();
  const section = useRef<HTMLElement>(null);
  const meshHost = useRef<HTMLDivElement>(null);
  const pinHost = useRef<HTMLDivElement>(null);
  const pinCache = useRef<PinLayoutCache>({
    width: 0,
    height: 0,
    compact: false,
    buttons: [],
    sizes: new Map(),
  });
  const loading = useRef<HTMLParagraphElement>(null);
  const controls = useRef<SceneControls | null>(null);
  const pendingResponse = useRef<number | null>(null);
  const select = useEffectEvent(onSelect);
  const hover = useEffectEvent(onHover);
  const unavailable = useEffectEvent(onUnavailable);
  const guideFocus = useEffectEvent(() => focus);
  const initialization = useEffectEvent(() => ({ active, selected }));

  useLayoutEffect(() => {
    const root = pinHost.current;
    if (!root) return;
    const cache = pinCache.current;
    const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("button"));
    const sizes = new Map<HTMLButtonElement, { halfWidth: number; pinHeight: number }>();
    for (const pin of buttons) {
      if (!pin.hidden) {
        const w = pin.offsetWidth;
        const h = pin.offsetHeight;
        if (w > 0 && h > 0) sizes.set(pin, { halfWidth: w / 2, pinHeight: h });
      }
    }
    cache.buttons = buttons;
    cache.sizes = sizes;
  }, [pins]);

  useEffect(() => {
    const root = pinHost.current;
    if (!root) return;
    const updateSize = () => {
      const cache = pinCache.current;
      const nextWidth = root.clientWidth;
      const nextHeight = root.clientHeight;
      if (!nextWidth || !nextHeight) return;
      const nextCompact = nextWidth <= 650;
      if (nextCompact !== cache.compact) {
        cache.sizes.clear();
      }
      cache.width = nextWidth;
      cache.height = nextHeight;
      cache.compact = nextCompact;
    };
    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const host = meshHost.current;
    if (!host) return;
    let removed = false;
    let started = false;
    let frame = 0;
    let waitObserver: ResizeObserver | null = null;

    const boot = () => {
      if (removed || started) return;
      if (!host.clientWidth || !host.clientHeight) return;
      started = true;
      waitObserver?.disconnect();
      waitObserver = null;
      frame = requestAnimationFrame(() => {
        import("./scene")
          .then(({ startScene }) => {
            if (removed) return;
            const viewer = startScene(host, districts, {
              select,
              hover,
              unavailable,
              project(points) {
                if (pinHost.current) placePins(pinHost.current, pinCache.current, points);
                if (loading.current && !loading.current.hidden) loading.current.hidden = true;
                viewer.highlight(guideFocus());
                if (points.length && pendingResponse.current !== null) {
                  viewer.respond(pendingResponse.current);
                  pendingResponse.current = null;
                }
              },
            });
            controls.current = viewer;
            const initial = initialization();
            pendingResponse.current = initial.selected >= 0 ? initial.selected : null;
            viewer.setDistrict(initial.active);
          })
          .catch(() => {
            if (!removed) unavailable();
          });
      });
    };

    if (host.clientWidth > 0 && host.clientHeight > 0) {
      boot();
    } else {
      waitObserver = new ResizeObserver(boot);
      waitObserver.observe(host);
    }

    return () => {
      removed = true;
      waitObserver?.disconnect();
      cancelAnimationFrame(frame);
      controls.current?.dispose();
      controls.current = null;
      pendingResponse.current = null;
    };
  }, [districts]);

  useLayoutEffect(() => {
    pendingResponse.current = selected >= 0 ? selected : null;
    controls.current?.setDistrict(active);
  }, [active, selected]);

  useLayoutEffect(() => {
    controls.current?.highlight(focus);
  }, [focus]);

  return (
    <section ref={section} className={styles.stage} tabIndex={-1} aria-label={t("mapLabel")}>
      <div ref={meshHost} className={styles.meshHost} aria-hidden="true" />
      <p ref={loading} className={styles.loading} role="status">
        {t("loading")}
      </p>
      <div
        ref={pinHost}
        className={styles.pins}
        role="group"
        aria-label={t(active === null ? "destinations" : "guideItems")}
      >
        {pins.map(
          (
            {
              key,
              label,
              accessibleLabel,
              Icon,
              color,
              tint,
              number,
              planned,
              inactive,
              progress,
              progressLabel,
            },
            index
          ) => (
            <button
              key={key}
              type="button"
              aria-label={accessibleLabel}
              aria-describedby={progressLabel ? `${id}-${index}-progress` : undefined}
              aria-pressed={active === null ? undefined : index === selected}
              data-linked={active !== null && focus === index ? "" : undefined}
              data-planned={planned ? "" : undefined}
              data-inactive={inactive ? "" : undefined}
              className={styles.pin}
              style={{ "--topic": color, "--tint": tint } as React.CSSProperties}
              onClick={() => onSelect(index)}
              onPointerOver={(event) => {
                if (event.pointerType === "mouse") onHover(index);
              }}
              onPointerOut={(event) => {
                if (
                  !(
                    event.relatedTarget instanceof Node &&
                    event.currentTarget.contains(event.relatedTarget)
                  )
                )
                  onHover();
              }}
              onFocus={() => onHover(index)}
              onBlur={() => onHover()}
            >
              <span className={styles.marker} aria-hidden="true">
                {progress ? (
                  <span className={styles.pinProgress}>
                    {format.number(progress.done)}/{format.number(progress.total)}
                  </span>
                ) : (
                  (number ?? (Icon && <Icon />))
                )}
              </span>
              {label}
              {progressLabel && (
                <span className="sr-only" id={`${id}-${index}-progress`}>
                  {progressLabel}
                </span>
              )}
            </button>
          )
        )}
      </div>
      <div className={styles.stageTop}>
        <div className={styles.stageLocation}>
          {active !== null && (
            <button
              type="button"
              className={styles.return}
              onClick={() => {
                onTown();
                section.current?.focus({ preventScroll: true });
              }}
            >
              <ChevronLeft aria-hidden="true" />
              {t("backTown")}
            </button>
          )}
          <span className={styles.place}>
            <MapPin aria-hidden="true" />
            {title}
          </span>
        </div>
        <div className={styles.camera} role="group" aria-label={t("camera")}>
          {cameraButtons.map(([Icon, action, handle]) => (
            <button
              key={action}
              type="button"
              aria-label={t(action)}
              title={t(action)}
              onClick={() => {
                if (controls.current) handle(controls.current);
              }}
            >
              <Icon aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
      <div className={styles.stageBottom}>
        <span>
          {active !== null ? (
            <FileText aria-hidden="true" />
          ) : route ? (
            <Route aria-hidden="true" />
          ) : (
            <Move aria-hidden="true" />
          )}
          {active !== null ? (
            hint
          ) : route ? (
            t("numbered")
          ) : (
            <>
              {t("orbit")} <i /> {t("pick")}
            </>
          )}
        </span>
        <span className={styles.illustrated}>{t("illustrated")}</span>
      </div>
      {mobileFooter}
    </section>
  );
}
