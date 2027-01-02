import Image from "next/image";
import { ArrowRightIcon, ArrowUpRightIcon, TrainIcon } from "@phosphor-icons/react";
import type { MapRegion } from "@/data/resident-plan-map";
import { tripPhotos } from "@/data/resident-trip-photos";
import { railBand, railBands } from "./trip-map-symbols";

export function DestinationPhoto({
  region,
  onChoose,
}: {
  region: MapRegion;
  onChoose?: () => void;
}) {
  const photo = tripPhotos[region.id];
  if (!photo) return null;
  const googleMaps =
    "https://www.google.com/maps/search/?" +
    new URLSearchParams({
      api: "1",
      query:
        region.id === "ammersee" ? "Herrsching am Ammersee, Germany" : region.label + ", Germany",
    });

  return (
    <figure className="overflow-hidden rounded-2xl border border-[#cbd7c4] bg-[#fffdf8]">
      <div
        className={"relative isolate bg-[#dce9df] " + (onChoose ? "aspect-[5/3]" : "aspect-[2/1]")}
      >
        <Image
          src={photo.src}
          alt={region.label}
          fill
          sizes="(max-width: 1023px) 90vw, 450px"
          className="object-cover"
        />
        {onChoose ? (
          <button
            type="button"
            onClick={onChoose}
            className="absolute inset-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#101d20]/95 via-[#101d20]/35 to-transparent p-3 text-left text-white hover:from-[#101d20] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            <span>
              <span className="block text-lg leading-tight font-bold">{region.label}</span>
              <span className="text-sm">
                {region.minutes} min by rail · {region.count}{" "}
                {region.count === 1 ? "outing" : "outings"}
              </span>
            </span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#174739]">
              <ArrowRightIcon size={17} aria-hidden="true" />
            </span>
          </button>
        ) : (
          <a
            href={googleMaps}
            target="_blank"
            rel="noreferrer"
            className="absolute right-2 bottom-2 inline-flex min-h-11 items-center gap-1 rounded-full bg-[#fffdf8] px-3 text-sm font-bold text-[#19335d] shadow-sm hover:underline"
          >
            Google Maps <ArrowUpRightIcon size={15} aria-hidden="true" />
          </a>
        )}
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
  );
}

export function RegionalLegend({
  regions,
  band,
  onBandChange,
}: {
  regions: MapRegion[];
  band: number | null;
  onBandChange: (band: number | null) => void;
}) {
  return (
    <div
      role="group"
      aria-labelledby="rail-legend"
      className="rounded-2xl border border-[#cfdbd0] bg-[#fbfdf8] p-3 sm:p-4"
    >
      <p id="rail-legend" className="flex items-center gap-2 font-bold text-[#163f35]">
        <TrainIcon size={18} aria-hidden="true" /> Map legend
      </p>
      <p className="mt-1 text-xs text-zinc-600">Estimated one-way rail time from München Hbf</p>
      <div className="mt-2 flex flex-wrap gap-1 lg:grid">
        <button
          type="button"
          aria-pressed={band === null}
          onClick={() => onBandChange(null)}
          className="flex min-h-11 items-center gap-2 rounded-lg border border-transparent px-2.5 text-left text-sm font-semibold text-[#163f35] hover:bg-[#edf2eb] aria-pressed:border-[#c5d5c9] aria-pressed:bg-[#e2ece4]"
        >
          All destinations
        </button>
        {railBands.map(({ label, color }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={band === index}
            disabled={
              !regions.some((region) => region.minutes && railBand(region.minutes) === index)
            }
            onClick={() => onBandChange(band === index ? null : index)}
            className="flex min-h-11 items-center gap-2 rounded-lg border border-transparent px-2.5 text-left text-sm font-semibold text-[#163f35] hover:bg-[#edf2eb] disabled:opacity-50 aria-pressed:border-[#c5d5c9] aria-pressed:bg-[#e2ece4]"
          >
            <span
              aria-hidden="true"
              className="size-3 rounded-full"
              style={{ backgroundColor: color }}
            />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
