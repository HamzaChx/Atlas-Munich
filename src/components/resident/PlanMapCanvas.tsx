"use client";

import "leaflet/dist/leaflet.css";
import { useMemo } from "react";
import L from "leaflet";
import { Circle, MapContainer, Marker, TileLayer, Tooltip } from "react-leaflet";
import { useRouter } from "@/i18n/navigation";
import type { PlanMapPin } from "@/data/resident-plan-map";

export type MapPin = PlanMapPin & { count: number; href: string };

const cityColors: Record<string, string> = {
  centre: "#2b5ba1",
  north: "#694792",
  west: "#3d6451",
  south: "#994a36",
  haidhausen: "#805722",
  riem: "#176773",
};
const labelSides: Record<string, "left" | "right"> = {
  dachau: "left",
  oberschleissheim: "right",
  ammersee: "left",
  starnberg: "right",
};

function Pin({ pin, selected }: { pin: MapPin; selected: boolean }) {
  const router = useRouter();
  const color = selected ? "#142e59" : (cityColors[pin.id] ?? "#20644d");
  const labelSide = labelSides[pin.id];
  const icon = useMemo(() => {
    const badge = document.createElement("span");
    badge.textContent = String(pin.count);
    badge.style.backgroundColor = color;
    badge.className =
      "grid size-9 place-items-center rounded-full border-[3px] border-white text-sm font-bold text-white shadow";
    return L.divIcon({ html: badge, className: "", iconSize: [36, 36] });
  }, [pin.count, color]);
  const open = () => router.push(pin.href);

  return (
    <>
      {pin.radius && (
        <Circle
          center={pin.position}
          radius={pin.radius}
          pathOptions={{ color, weight: selected ? 2 : 1, fillOpacity: selected ? 0.19 : 0.09 }}
          eventHandlers={{ click: open }}
        />
      )}
      <Marker
        position={pin.position}
        title={pin.label + ", " + pin.count + " outings"}
        alt={pin.label + ", " + pin.count + " outings"}
        icon={icon}
        eventHandlers={{ click: open }}
      >
        <Tooltip
          permanent
          interactive
          direction={labelSide ?? "bottom"}
          offset={labelSide ? [labelSide === "left" ? -15 : 15, 0] : [0, 15]}
          opacity={1}
          className="cursor-pointer"
          eventHandlers={{ click: open }}
        >
          <strong>{pin.label}</strong>
        </Tooltip>
      </Marker>
    </>
  );
}

export default function PlanMapCanvas({ pins, active }: { pins: MapPin[]; active?: string }) {
  const bounds = L.latLngBounds(pins.map((pin) => pin.position));
  return (
    <MapContainer
      bounds={bounds}
      boundsOptions={{ padding: [35, 44], maxZoom: 12 }}
      scrollWheelZoom={false}
      className="z-0 h-[29rem] w-full bg-[#e6eced] sm:h-[32rem] [&_.leaflet-tile-pane]:saturate-[0.65]"
    >
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        keepBuffer={1}
      />
      {pins.map((pin) => (
        <Pin key={pin.id} pin={pin} selected={pin.id === active} />
      ))}
    </MapContainer>
  );
}
