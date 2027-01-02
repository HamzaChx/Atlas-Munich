"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  AirplaneTiltIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  BuildingsIcon,
  CoffeeIcon,
  ClockIcon,
  FilmSlateIcon,
  PaletteIcon,
  StorefrontIcon,
  TrainIcon,
  MapPinIcon,
  TreeIcon,
} from "@phosphor-icons/react";
import type { MapGuide, MapRegion } from "@/data/resident-plan-map";
import { DestinationPhoto, RegionalLegend } from "./RegionalMapTools";
import { glyphFor, railBand } from "./trip-map-symbols";

const GuideDialog = dynamic(() => import("./GuideDialog"), { ssr: false });

const TripMapCanvas = dynamic(() => import("./TripMapCanvas"), {
  ssr: false,
  loading: () => (
    <div className="grid h-[23rem] place-items-center bg-[#e6ede7] text-sm font-medium sm:h-[29rem]">
      Loading map…
    </div>
  ),
});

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

function GuidePreview({
  guide,
  index,
  total,
  onPage,
  onOpen,
}: {
  guide: MapGuide;
  index: number;
  total: number;
  onPage: (offset: number) => void;
  onOpen: () => void;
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
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={onOpen}
        className="mt-4 inline-flex min-h-11 self-start items-center gap-1.5 rounded-lg bg-[#19335d] px-4 font-bold text-white hover:bg-[#254774]"
      >
        Open the guide <ArrowRightIcon size={16} aria-hidden="true" />
      </button>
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

const kindLabels = {
  park: "Outdoors",
  library: "Library",
  culture: "Museum or art",
  venue: "Venue",
  cinema: "Cinema",
  aviation: "Aviation",
  market: "Market",
  cafe: "Café",
};

function PlaceLegend({ current }: { current?: MapRegion }) {
  const kinds = [
    ...new Set(current?.places.filter((place) => place.position).map((place) => place.kind)),
  ];
  return (
    <div
      aria-label="Map legend"
      role="group"
      className="flex flex-wrap items-center gap-x-4 gap-y-1 px-1 pt-2 text-xs text-[#263d4e]"
    >
      <span className="font-bold">Map legend</span>
      {current ? (
        kinds.map((kind) => (
          <span key={kind} className="inline-flex items-center gap-1">
            <svg
              aria-hidden="true"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={glyphFor[kind]} />
            </svg>
            {kindLabels[kind]}
          </span>
        ))
      ) : (
        <span className="inline-flex items-center gap-1">
          <MapPinIcon size={17} aria-hidden="true" /> Neighbourhood pins show the number of outings
        </span>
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
  const [guideDialog, setGuideDialog] = useState<string>();
  const [band, setBand] = useState<number | null>(null);
  const [regionId, setRegion] = useState(initialRegion);
  const [placeId, setPlace] = useState(initialPlace);
  const [guideIndex, setGuideIndex] = useState<number | undefined>();
  const map = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const moveFocus = useRef(false);
  const current = regions.find((item) => item.id === regionId);
  const regionalOverview = outside && !current;
  const visibleRegions =
    regionalOverview && band !== null
      ? regions.filter(({ minutes }) => minutes && railBand(minutes) === band)
      : regions;
  const spotlight =
    [band === null ? "schliersee" : "starnberg", "landshut", "tegernsee"]
      .map((id) => visibleRegions.find((region) => region.id === id))
      .find(Boolean) ?? visibleRegions[0];
  const place = current?.places.find((item) => item.id === placeId) ?? current?.places[0];
  const initialIndex = place?.guides.findIndex((guide) => guide.id === initialGuide) ?? -1;
  const index = guideIndex ?? Math.max(0, initialIndex);
  const guide = place?.guides[index];

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    map.current
      ?.querySelector<HTMLButtonElement>(current ? "[data-map-back]" : "[data-region-select]")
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
      <div className="rounded-3xl border border-[#cbd7c4] bg-[#edf1e9] p-3 sm:p-4">
        {current ? (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              data-map-back
              onClick={() => chooseRegion(undefined)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#fffdf8] px-3 text-sm font-bold text-zellige hover:underline"
            >
              <ArrowLeftIcon size={16} aria-hidden="true" /> Back to{" "}
              {outside ? "the region" : "Munich"}
            </button>
            <h2 className="text-xl font-bold tracking-tight text-[#233b60] sm:text-2xl">
              {current.label}
            </h2>
          </div>
        ) : (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            {regionalOverview && (
              <div>
                <h3 className="text-xl font-bold tracking-tight text-[#163f35] sm:text-2xl">
                  Day trips from Munich
                </h3>
                <p className="mt-1 text-sm text-[#365849]">
                  Pick a pin to see photos and ready-made routes.
                </p>
              </div>
            )}
            <label className=" flex w-fit flex-wrap items-center gap-2 text-sm font-semibold text-[#233b60]">
              {outside ? "Destination" : "Neighbourhood"}
              <select
                data-region-select
                value=""
                onChange={(event) => chooseRegion(event.target.value)}
                className="min-h-11 max-w-full rounded-xl border border-[#cbd7c4] bg-[#fffdf8] px-3"
              >
                <option value="" disabled>
                  {outside ? "Choose a destination" : "Choose a neighbourhood"}
                </option>
                {visibleRegions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                    {item.minutes ? " · " + item.minutes + " min" : ""}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
        <div
          className={
            current
              ? "grid items-start gap-3 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]"
              : regionalOverview
                ? "grid gap-3 lg:grid-cols-[minmax(0,1fr)_16rem] xl:grid-cols-[minmax(0,1fr)_18rem]"
                : ""
          }
        >
          {regionalOverview && (
            <aside className="contents lg:col-start-2 lg:row-start-1 lg:block lg:space-y-3">
              <RegionalLegend regions={regions} band={band} onBandChange={setBand} />
              {spotlight && (
                <div className="row-start-3">
                  <DestinationPhoto
                    region={spotlight}
                    onChoose={() => chooseRegion(spotlight.id)}
                  />
                </div>
              )}
            </aside>
          )}
          <div className={regionalOverview ? "lg:col-start-1 lg:row-start-1" : undefined}>
            <div className="overflow-hidden rounded-2xl border border-[#cbd7c4]">
              <TripMapCanvas
                regions={visibleRegions}
                current={current}
                activePlace={place?.id}
                outside={outside}
                onRegion={chooseRegion}
                onPlace={choosePlace}
              />
            </div>
            {!regionalOverview && <PlaceLegend current={current} />}
            {current && current.places.length > 1 && (
              <div
                role="group"
                aria-label="Starting places"
                className="mt-2 flex flex-wrap gap-1.5"
              >
                {current.places.map((item) => {
                  const Icon = placeIcons[item.kind];
                  const selected = place?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => choosePlace(item.id)}
                      className={
                        "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 text-left text-xs font-semibold " +
                        (selected
                          ? "border-[#19335d] bg-[#19335d] text-white"
                          : "border-[#cbd7c4] bg-[#fffdf8] text-[#233b60] hover:border-[#233b60]")
                      }
                    >
                      <Icon size={17} aria-hidden="true" weight="duotone" />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          {current && place && guide && (
            <div ref={popup} className="scroll-mt-24 space-y-3">
              {outside && <DestinationPhoto region={current} />}
              <GuidePreview
                guide={guide}
                index={index}
                total={place.guides.length}
                onPage={(offset) => setGuideIndex(index + offset)}
                onOpen={() => setGuideDialog(guide.id)}
              />
            </div>
          )}
        </div>
      </div>
      {guideDialog && <GuideDialog id={guideDialog} onClose={() => setGuideDialog(undefined)} />}
    </div>
  );
}
