"use client";

import dynamic from "next/dynamic";
import { Link } from "@/i18n/navigation";
import type { MapPin } from "./PlanMapCanvas";

const MapCanvas = dynamic(() => import("./PlanMapCanvas"), {
  ssr: false,
  loading: () => (
    <div
      role="status"
      className="grid h-[29rem] place-items-center bg-[#e6eced] text-sm font-bold text-zellige sm:h-[32rem]"
    >
      Loading outing map…
    </div>
  ),
});

export function PlanMap({
  pins,
  active,
  outside,
}: {
  pins: MapPin[];
  active?: string;
  outside: boolean;
}) {
  return (
    <>
      <div
        className="overflow-hidden rounded-2xl border border-[#d6d3ca]"
        role="region"
        aria-label={outside ? "Day trip map" : "Munich outing map"}
      >
        <MapCanvas key={outside ? "region" : "city"} pins={pins} active={active} />
      </div>
      <details className="mt-2">
        <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-zellige hover:underline">
          Choose an area by name
        </summary>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {pins.map((pin) => (
            <Link
              key={pin.id}
              href={pin.href}
              aria-current={pin.id === active ? "location" : undefined}
              className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-zellige hover:underline"
            >
              {pin.label} <span className="text-zinc-600">({pin.count})</span>
            </Link>
          ))}
        </div>
      </details>
    </>
  );
}
