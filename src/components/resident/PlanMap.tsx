"use client";

import { useEffect, useRef, useState } from "react";
import {
  AirplaneTiltIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  BuildingsIcon,
  CoffeeIcon,
  ClockIcon,
  FilmSlateIcon,
  MapPinIcon,
  PaletteIcon,
  StorefrontIcon,
  TrainIcon,
  TreeIcon,
} from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import { planMapHref, type MapGuide, type MapRegion } from "@/data/resident-plan-map";

const city = {
  west: { x: 19, y: 48, shape: "25,126 135,65 212,109 248,222 192,291 78,265", color: "#b9d1ac" },
  north: {
    x: 43,
    y: 22,
    shape: "135,65 248,22 396,53 424,135 351,183 258,164 212,109",
    color: "#d7c6ea",
  },
  centre: {
    x: 47,
    y: 48,
    shape: "258,164 351,183 424,135 460,218 381,285 285,273 248,222",
    color: "#f5d493",
  },
  south: {
    x: 43,
    y: 77,
    shape: "192,291 248,222 285,273 381,285 446,338 376,389 237,378",
    color: "#edbda7",
  },
  haidhausen: {
    x: 69,
    y: 53,
    shape: "424,135 478,102 549,148 567,242 520,311 446,338 381,285 460,218",
    color: "#b9d6ec",
  },
  riem: {
    x: 86,
    y: 42,
    shape: "478,102 588,57 676,101 697,198 635,276 567,242 549,148",
    color: "#9fcfc7",
  },
};
const region = {
  dachau: [27, 24],
  oberschleissheim: [52, 27],
  freising: [78, 13],
  poing: [84, 40],
  bruck: [15, 44],
  ammersee: [15, 66],
  starnberg: [45, 70],
  murnau: [27, 88],
  tegernsee: [77, 86],
};
const placeIcons = {
  park: TreeIcon,
  library: BookOpenIcon,
  culture: PaletteIcon,
  venue: BuildingsIcon,
  cinema: FilmSlateIcon,
  aviation: AirplaneTiltIcon,
  market: StorefrontIcon,
  cafe: CoffeeIcon,
};

function RegionShape({
  outside,
  regions,
  onChoose,
}: {
  outside: boolean;
  regions: MapRegion[];
  onChoose: (id: string) => void;
}) {
  return (
    <div className="relative min-h-[26rem] overflow-hidden rounded-3xl bg-[#e6eedb] sm:min-h-[30rem]">
      <svg
        viewBox="0 0 720 410"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M398 -10C372 48 427 83 399 135S382 212 407 255 395 337 419 420"
          fill="none"
          stroke="#90cbd5"
          strokeWidth="17"
          opacity=".8"
        />
        {outside ? (
          <>
            <path
              d="M90 295q12-43 39-66t31 7q-20 41-53 73zm172 46q24-29 34-65t-2-26q-28 43-36 81zM589 337q25-31 31-20t-11 38q-17 33-27 21z"
              fill="#9ad0dd"
            />
            <path d="M0 366Q132 312 228 361t244 4q135-41 248-18v63H0z" fill="#c6d9bb" />
            {Object.values(region).map(([x, y]) => (
              <path
                key={x + "," + y}
                d={"M398 209L" + x * 7.2 + " " + y * 4.1}
                stroke="#8aa092"
                strokeWidth="2"
                strokeDasharray="5 6"
                fill="none"
              />
            ))}
          </>
        ) : (
          Object.entries(city).map(([id, { shape, color }]) => (
            <polygon
              key={id}
              points={shape}
              fill={color}
              stroke="#fffdf3"
              strokeWidth="5"
              className="cursor-pointer motion-safe:transition-opacity hover:opacity-70"
              onClick={() => onChoose(id)}
            />
          ))
        )}
        {!outside && (
          <path
            d="M398 -10C372 48 427 83 399 135S382 212 407 255 395 337 419 420"
            fill="none"
            stroke="#77bbc9"
            strokeWidth="9"
            className="pointer-events-none"
          />
        )}
      </svg>
      {outside && (
        <span className="pointer-events-none absolute top-[50%] left-[55%] -translate-x-1/2 rounded-full bg-[#1f3651] px-3 py-1 text-xs font-bold text-white">
          Munich
        </span>
      )}
      {regions.map((item) => {
        const pos = outside
          ? region[item.id as keyof typeof region]
          : city[item.id as keyof typeof city];
        const [x, y] = Array.isArray(pos) ? pos : [pos.x, pos.y];
        return (
          <button
            key={item.id}
            type="button"
            data-region-launch
            style={{ left: x + "%", top: y + "%" }}
            onClick={() => onChoose(item.id)}
            className="group absolute grid min-h-11 w-max max-w-[31%] -translate-x-1/2 -translate-y-1/2 justify-items-center gap-1 rounded-xl px-1 text-center focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <span
              className={
                "grid size-9 place-items-center rounded-full border-2 border-white text-white shadow motion-safe:transition-transform group-hover:scale-110 " +
                (outside ? "bg-[#20644d]" : "bg-[#233b60]")
              }
            >
              {outside ? (
                <TrainIcon size={18} aria-hidden="true" />
              ) : (
                <MapPinIcon size={18} weight="fill" aria-hidden="true" />
              )}
            </span>
            <span className="rounded-md bg-[#fffdf3] px-1.5 py-0.5 text-xs leading-tight font-bold text-[#233b60] shadow-sm sm:text-sm">
              {item.label}
            </span>
            <span className="rounded-full bg-[#1f3651]/90 px-1.5 text-[0.7rem] font-bold text-white">
              {item.count} outings
            </span>
          </button>
        );
      })}
    </div>
  );
}

function GuidePopup({
  guide,
  index,
  total,
  onPage,
  href,
}: {
  guide: MapGuide;
  index: number;
  total: number;
  onPage: (offset: number) => void;
  href: string;
}) {
  return (
    <div
      className="relative flex h-full flex-col rounded-2xl border border-[#d6d3ca] bg-[#fffdf8] p-5 shadow-sm"
      aria-label="Guide preview"
    >
      <div aria-live="polite">
        <p className="text-sm font-bold text-zellige">
          {guide.area} · {guide.theme}
        </p>
        <h3 className="mt-1 text-balance text-2xl font-bold tracking-tight">{guide.title}</h3>
        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-zinc-700">
          <span className="inline-flex items-center gap-1">
            <ClockIcon size={15} aria-hidden="true" /> {guide.duration}
            {guide.travel ? " on site" : ""}
          </span>
          <span>{guide.cost}</span>
        </p>
        {guide.travel && (
          <p className="mt-2 flex items-center gap-1.5 text-sm text-zinc-700">
            <TrainIcon size={16} aria-hidden="true" /> {guide.travel}
          </p>
        )}
        <p className="mt-3 text-sm leading-relaxed text-zinc-700">{guide.route}</p>
      </div>
      <Link
        href={href}
        className="mt-4 inline-flex min-h-11 self-start items-center gap-1.5 rounded-lg bg-[#19335d] px-4 font-bold text-white hover:bg-[#254774]"
      >
        Open the guide <ArrowRightIcon size={16} aria-hidden="true" />
      </Link>
      {total > 1 && (
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-2 text-sm">
          <button
            type="button"
            onClick={() => onPage(-1)}
            disabled={index === 0}
            className="min-h-11 font-bold text-zellige disabled:text-zinc-500"
          >
            Previous
          </button>
          <span>
            {index + 1} of {total} guides
          </span>
          <button
            type="button"
            onClick={() => onPage(1)}
            disabled={index === total - 1}
            className="min-h-11 font-bold text-zellige disabled:text-zinc-500"
          >
            Next guide
          </button>
        </div>
      )}
    </div>
  );
}

export function PlanMap({
  regions,
  initialRegion,
  initialPlace,
  initialGuide,
  outside,
}: {
  regions: MapRegion[];
  initialRegion?: string;
  initialPlace?: string;
  initialGuide?: string;
  outside: boolean;
}) {
  const [regionId, setRegion] = useState(initialRegion);
  const [placeId, setPlace] = useState(initialPlace);
  const [guideIndex, setGuideIndex] = useState<number | undefined>();
  const map = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  const current = regions.find((item) => item.id === regionId);
  const place = current?.places.find((item) => item.id === placeId) ?? current?.places[0];
  const initialIndex = place?.guides.findIndex((guide) => guide.id === initialGuide) ?? -1;
  const index = guideIndex ?? Math.max(0, initialIndex);
  const guide = place?.guides[index];

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    map.current
      ?.querySelector<HTMLButtonElement>(current ? "[data-map-back]" : "[data-region-launch]")
      ?.focus({ preventScroll: true });
  }, [current]);

  function chooseRegion(id: string | undefined) {
    moveFocus.current = true;
    setRegion(id);
    setPlace(undefined);
    setGuideIndex(0);
  }

  function choosePlace(id: string) {
    setPlace(id);
    setGuideIndex(0);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      popup.current?.scrollIntoView({ block: "nearest" });
    }
  }

  return (
    <div ref={map} role="region" aria-label={outside ? "Day trip map" : "Munich outing map"}>
      {current && place && guide ? (
        <div
          key={current.id}
          className="rounded-3xl border border-[#cbd7c4] bg-[#e6eedb] p-3 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-300 sm:p-5"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-y-1">
            <button
              type="button"
              data-map-back
              onClick={() => chooseRegion(undefined)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#fffdf3] px-3 text-sm font-bold text-zellige hover:underline"
            >
              <ArrowLeftIcon size={16} aria-hidden="true" /> Back to{" "}
              {outside ? "the region" : "Munich"}
            </button>
            <h2 className="px-2 text-xl font-bold tracking-tight text-[#233b60] sm:text-2xl">
              {current.label}
            </h2>
          </div>
          <div className="grid gap-3 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
            <div
              style={{
                backgroundColor: outside ? "#cfdfc8" : city[current.id as keyof typeof city].color,
              }}
              className="relative order-2 grid content-center grid-cols-2 gap-2 overflow-hidden rounded-2xl px-2 py-4 sm:grid-cols-3 sm:gap-3 sm:p-5 lg:order-0"
            >
              <svg
                viewBox="0 0 440 250"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path
                  d="M-20 140C70 49 159 210 235 140S327 31 463 62"
                  fill="none"
                  stroke="#fff6e2"
                  strokeWidth="24"
                />
                <path
                  d="M120 -15C192 60 136 148 228 201S302 251 370 267"
                  fill="none"
                  stroke="#a3d0db"
                  strokeWidth="14"
                />
                <path
                  d="M-15 28Q137 92 267 44T445 132"
                  fill="none"
                  stroke="#fff6e2"
                  strokeWidth="15"
                />
              </svg>
              {current.places.map((item) => {
                const Icon = placeIcons[item.kind];
                const selected = place.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => choosePlace(item.id)}
                    className="group relative grid min-h-20 content-start justify-items-center gap-1 rounded-xl px-1 py-1 text-center focus-visible:outline-2"
                  >
                    <span
                      className={
                        "grid size-10 place-items-center rounded-full border-2 border-white shadow-sm motion-safe:transition-transform group-hover:scale-110 " +
                        (selected ? "bg-[#19335d] text-white" : "bg-[#fff8e4] text-[#234765]")
                      }
                    >
                      <Icon size={20} weight="duotone" aria-hidden="true" />
                    </span>
                    <span
                      className={
                        "max-w-full rounded-md px-1.5 py-0.5 text-xs leading-tight font-bold " +
                        (selected ? "bg-[#19335d] text-white" : "bg-[#fffdf3] text-[#233b60]")
                      }
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <div ref={popup} className="scroll-mt-24">
              <GuidePopup
                guide={guide}
                index={index}
                total={place.guides.length}
                onPage={(offset) => setGuideIndex(index + offset)}
                href={planMapHref({ outside, group: current.id, place: place.id, plan: guide.id })}
              />
            </div>
          </div>
        </div>
      ) : (
        <RegionShape outside={outside} regions={regions} onChoose={chooseRegion} />
      )}
      <p className="mt-2 text-xs font-semibold text-zinc-600">
        Schematic map · Exact directions are in each guide.
      </p>
    </div>
  );
}
