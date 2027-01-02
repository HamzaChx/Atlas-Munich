"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useMemo } from "react";
import L from "leaflet";
import { Circle, MapContainer, Marker, TileLayer, Tooltip, useMap } from "react-leaflet";
import type { MapPlace, MapRegion } from "@/data/resident-plan-map";

type Point = [number, number];
const regionCenters: Record<string, Point> = {
  centre: [48.136, 11.584],
  north: [48.166, 11.561],
  west: [48.149, 11.495],
  south: [48.105, 11.555],
  haidhausen: [48.13, 11.624],
  riem: [48.132, 11.695],
  oberschleissheim: [48.249, 11.568],
  poing: [48.173, 11.812],
  starnberg: [47.997, 11.341],
  ammersee: [48.0, 11.183],
  dachau: [48.26, 11.434],
  freising: [48.403, 11.749],
  bruck: [48.178, 11.256],
  tegernsee: [47.713, 11.756],
  murnau: [47.683, 11.2],
  augsburg: [48.369, 10.898],
  landshut: [48.54, 12.151],
  "bad-toelz": [47.76, 11.557],
  schliersee: [47.733, 11.867],
};
const mapColors: Record<string, string> = {
  centre: "#2b5ba1",
  north: "#694792",
  west: "#3d6451",
  south: "#994a36",
  haidhausen: "#805722",
  riem: "#176773",
};
const glyphFor = {
  park: "M12 3 5 15h14L12 3zm0 12v6",
  library: "M3 5h5a4 4 0 0 1 4 4v11a4 4 0 0 0-4-4H3V5zm18 0h-5a4 4 0 0 0-4 4v11a4 4 0 0 1 4-4h5V5z",
  culture: "M3 16 15 4l5 5L8 21H3v-5zm9-9 5 5",
  venue: "M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6",
  cinema: "M3 9h18v11H3V9zm0 0 15-6 2 4M8 7l2 2m4-4 2 2",
  aviation: "M22 3 2 10l8 3 3 8 9-18zM10 13l6-5",
  market: "M4 10v11h16V10M3 10l2-6h14l2 6H3zm6 11v-6h6v6",
  cafe: "M4 6h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V6zm13 1h2a2 2 0 1 1 0 4h-2M3 21h16",
};
const labelDirections: Record<string, "top" | "right" | "bottom" | "left"> = {
  dachau: "top",
  oberschleissheim: "right",
  poing: "right",
  bruck: "left",
  ammersee: "left",
  starnberg: "right",
  "bad-toelz": "top",
  schliersee: "right",
};
const labelOffsets = {
  top: [0, -16],
  right: [16, 0],
  bottom: [0, 16],
  left: [-16, 0],
} satisfies Record<string, Point>;
const tileKey = process.env.NEXT_PUBLIC_CARTO_API_KEY;

type Mark = {
  id: string;
  label: string;
  point: Point;
  color: string;
  caption: string;
  minutes?: number;
  kind?: MapPlace["kind"];
};

function MapGlyph({
  mark,
  showLabel,
  onChoose,
}: {
  mark: Mark;
  showLabel: boolean;
  onChoose: (id: string) => void;
}) {
  const direction = labelDirections[mark.id] ?? "bottom";
  const icon = useMemo(() => {
    const badge = document.createElement("span");
    badge.className =
      "grid h-9 place-items-center rounded-full border-[3px] border-white text-[0.65rem] font-bold whitespace-nowrap text-white shadow " +
      (mark.minutes ? "w-11" : "w-9");
    badge.style.backgroundColor = mark.color;
    if (mark.kind)
      badge.innerHTML =
        '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="' +
        glyphFor[mark.kind] +
        '"/></svg>';
    else badge.textContent = mark.caption;
    return L.divIcon({
      html: badge,
      className: "resident-map-marker",
      iconSize: [mark.minutes ? 44 : 36, 36],
    });
  }, [mark.caption, mark.color, mark.kind, mark.minutes]);
  return (
    <Marker
      position={mark.point}
      title={mark.label}
      alt={mark.label}
      ref={(marker) => {
        marker
          ?.getElement()
          ?.setAttribute(
            "aria-label",
            mark.label + (mark.minutes ? ", " + mark.minutes + " minutes from Munich" : "")
          );
      }}
      icon={icon}
      eventHandlers={{ click: () => onChoose(mark.id) }}
    >
      <Tooltip
        permanent={showLabel}
        interactive
        direction={direction}
        opacity={1}
        offset={labelOffsets[direction]}
        className={"cursor-pointer rounded-lg " + (mark.minutes ? "max-sm:!hidden" : "")}
        eventHandlers={{ click: () => onChoose(mark.id) }}
      >
        <strong>{mark.id === "ammersee" ? "Herrsching" : mark.label}</strong>
      </Tooltip>
    </Marker>
  );
}

function Camera({
  marks,
  selected,
  outside,
}: {
  marks: Mark[];
  selected?: string;
  outside: boolean;
}) {
  const map = useMap();
  useEffect(() => {
    map.invalidateSize({ pan: false });
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (selected) {
      if (marks.length > 1) {
        map.flyToBounds(L.latLngBounds(marks.map((mark) => mark.point)), {
          padding: [45, 45],
          maxZoom: 15,
          animate,
          duration: 0.55,
        });
      } else {
        map.flyTo(marks[0]?.point ?? regionCenters[selected], 14, { animate, duration: 0.55 });
      }
    } else {
      map.fitBounds(L.latLngBounds(marks.map((mark) => mark.point)), {
        padding: [47, 45],
        maxZoom: outside ? 10 : 12,
        animate,
      });
    }
  }, [map, marks, outside, selected]);
  return null;
}

export default function TripMapCanvas({
  regions,
  current,
  activePlace,
  outside,
  onRegion,
  onPlace,
}: {
  regions: MapRegion[];
  current?: MapRegion;
  activePlace?: string;
  outside: boolean;
  onRegion: (id: string) => void;
  onPlace: (id: string) => void;
}) {
  const marks = useMemo<Mark[]>(
    () =>
      current
        ? current.places.flatMap(({ id, label, kind, position }) =>
            position ? [{ id, label, point: position, caption: "", color: "#19335d", kind }] : []
          )
        : regions.map(({ id, label, count, minutes }) => ({
            id,
            label,
            point: regionCenters[id],
            color: mapColors[id] ?? "#20644d",
            caption: minutes ? minutes + " min" : String(count),
            minutes,
          })),
    [current, regions]
  );
  const choose = current ? onPlace : onRegion;
  return (
    <MapContainer
      center={[48.14, 11.57]}
      zoom={outside ? 9 : 12}
      scrollWheelZoom={false}
      zoomSnap={0.25}
      className={
        "z-0 h-[23rem] w-full bg-[#e6ede7] [&_.leaflet-tile-pane]:saturate-[0.65] [&_.leaflet-tile-pane]:brightness-105 " +
        (outside && !current ? "sm:h-[34rem]" : "sm:h-[29rem]")
      }
    >
      <Camera marks={marks} selected={current?.id} outside={outside} />
      <TileLayer
        url={
          tileKey
            ? `https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png?key=${tileKey}`
            : "https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        }
        attribution={
          tileKey
            ? '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
            : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
        keepBuffer={1}
      />
      {!current &&
        !outside &&
        marks.map((mark) => (
          <Circle
            key={mark.id}
            center={mark.point}
            radius={1750}
            pathOptions={{ color: mark.color, fillOpacity: 0.11, weight: 1.5 }}
            eventHandlers={{ click: () => choose(mark.id) }}
          />
        ))}
      {marks.map((mark) => (
        <MapGlyph
          key={mark.id}
          mark={mark}
          showLabel={!current || mark.id === activePlace}
          onChoose={choose}
        />
      ))}
    </MapContainer>
  );
}
