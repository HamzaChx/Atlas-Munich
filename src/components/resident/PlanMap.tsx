"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  AirplaneTiltIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  BuildingsIcon,
  CoffeeIcon,
  ClockIcon,
  FilmSlateIcon,
  ArrowUpRightIcon,
  PaletteIcon,
  StorefrontIcon,
  TrainIcon,
  TreeIcon,
} from "@phosphor-icons/react";
import { Link } from "@/i18n/navigation";
import { planMapHref, type MapGuide, type MapRegion } from "@/data/resident-plan-map";

import { tripPhotos } from "@/data/resident-trip-photos";

const TripMapCanvas = dynamic(() => import("./TripMapCanvas"), {
  ssr: false,
  loading: () => (
    <div className="grid h-[23rem] place-items-center bg-[#e6ede7] text-sm font-medium sm:h-[29rem]">
      Loading map?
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
  const photo = current && outside ? tripPhotos[current.id] : undefined;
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
          <label className="mb-3 flex w-fit flex-wrap items-center gap-2 text-sm font-semibold text-[#233b60]">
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
              {regions.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                  {item.minutes ? " · " + item.minutes + " min" : ""}
                </option>
              ))}
            </select>
          </label>
        )}
        <div
          className={
            current ? "grid items-start gap-3 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]" : ""
          }
        >
          <div>
            <div className="overflow-hidden rounded-2xl border border-[#cbd7c4]">
              <TripMapCanvas
                regions={regions}
                current={current}
                activePlace={place?.id}
                outside={outside}
                onRegion={chooseRegion}
                onPlace={choosePlace}
              />
            </div>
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
              {photo && (
                <figure className="overflow-hidden rounded-2xl border border-[#cbd7c4] bg-[#fffdf8]">
                  <div className="relative aspect-[2/1] bg-[#e0e9df]">
                    <Image
                      src={photo.src}
                      alt={current.label}
                      fill
                      sizes="(max-width: 1023px) 90vw, 450px"
                      className="object-cover"
                    />
                    <a
                      href={
                        "https://www.google.com/maps/search/?" +
                        new URLSearchParams({
                          api: "1",
                          query:
                            current.id === "ammersee"
                              ? "Herrsching am Ammersee, Germany"
                              : current.label + ", Germany",
                        })
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="absolute right-2 bottom-2 inline-flex min-h-11 items-center gap-1 rounded-full bg-[#fffdf8] px-3 text-sm font-bold text-[#19335d] shadow-sm hover:underline"
                    >
                      Google Maps <ArrowUpRightIcon size={15} aria-hidden="true" />
                    </a>
                  </div>
                  <figcaption className="px-3 py-1.5 text-xs text-zinc-700">
                    <a className="underline" href={photo.source}>
                      {photo.author}
                    </a>
                    {" · "}
                    {photo.licenseUrl ? (
                      <a className="underline" href={photo.licenseUrl}>
                        {photo.license}
                      </a>
                    ) : (
                      photo.license
                    )}
                    {" · Cropped"}
                  </figcaption>
                </figure>
              )}
              <GuidePopup
                guide={guide}
                index={index}
                total={place.guides.length}
                onPage={(offset) => setGuideIndex(index + offset)}
                href={planMapHref({ outside, group: current.id, place: place.id, plan: guide.id })}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
