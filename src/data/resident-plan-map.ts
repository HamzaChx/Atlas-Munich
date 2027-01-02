export type PlanMapPin = {
  id: string;
  label: string;
  areas: readonly string[];
  outside?: boolean;
};

export const planMapPins: readonly PlanMapPin[] = [
  {
    id: "centre",
    label: "Altstadt & Lehel",
    areas: [
      "City centre",
      "City centre & Lehel",
      "City centre & Isar",
      "City centre & Isarvorstadt",
      "Isarvorstadt",
      "Lehel",
      "Lehel & Englischer Garten",
      "Lehel & Isar",
    ],
  },
  {
    id: "north",
    label: "Schwabing & north",
    areas: [
      "Maxvorstadt",
      "Olympiapark",
      "Schwabing",
      "Schwabing-West",
      "Schwabing & Schwabing-West",
      "Schwabing-West & Olympiapark",
    ],
  },
  {
    id: "west",
    label: "Pasing & west",
    areas: [
      "Pasing",
      "Pasing & Obermenzing",
      "Obermenzing",
      "Nymphenburg",
      "Nymphenburg & Neuhausen",
      "Westend",
      "Westend & Sendling-Westpark",
    ],
  },
  {
    id: "south",
    label: "Sendling & Giesing",
    areas: ["Sendling", "Giesing"],
  },
  {
    id: "haidhausen",
    label: "Haidhausen & east",
    areas: [
      "Haidhausen",
      "Isar & Haidhausen",
      "Bogenhausen",
      "Werksviertel",
      "Haidhausen & Werksviertel",
      "Werksviertel & Haidhausen",
    ],
  },
  {
    id: "riem",
    label: "Riem & Trudering",
    areas: ["Riem", "Riem & Trudering"],
  },
  {
    id: "oberschleissheim",
    label: "Oberschleißheim",
    outside: true,
    areas: ["Oberschleißheim"],
  },
  { id: "poing", label: "Poing", outside: true, areas: ["Poing"] },
  {
    id: "starnberg",
    label: "Starnberg",
    outside: true,
    areas: ["Starnberg"],
  },
  {
    id: "ammersee",
    label: "Herrsching & Andechs",
    outside: true,
    areas: ["Herrsching", "Herrsching & Andechs"],
  },
  { id: "dachau", label: "Dachau", outside: true, areas: ["Dachau"] },
  {
    id: "freising",
    label: "Freising",
    outside: true,
    areas: ["Freising"],
  },
  {
    id: "bruck",
    label: "Fürstenfeldbruck",
    outside: true,
    areas: ["Fürstenfeldbruck"],
  },
  {
    id: "tegernsee",
    label: "Tegernsee",
    outside: true,
    areas: ["Tegernsee"],
  },
  { id: "murnau", label: "Murnau", outside: true, areas: ["Murnau"] },
  { id: "augsburg", label: "Augsburg", outside: true, areas: ["Augsburg"] },
  { id: "landshut", label: "Landshut", outside: true, areas: ["Landshut"] },
  { id: "bad-toelz", label: "Bad Tölz", outside: true, areas: ["Bad Tölz"] },
  { id: "schliersee", label: "Schliersee", outside: true, areas: ["Schliersee"] },
];

export type MapGuide = {
  id: string;
  title: string;
  area: string;
  theme: string;
  duration: string;
  cost: string;
  route: string;
  travel?: string;
};

export type MapPlace = {
  id: string;
  label: string;
  kind: "park" | "library" | "culture" | "venue" | "cinema" | "aviation" | "market" | "cafe";
  guides: MapGuide[];
  position?: [number, number];
};

export type MapRegion = {
  id: string;
  label: string;
  count: number;
  places: MapPlace[];
  minutes?: number;
};

export type PlanMapSelection = {
  outside: boolean;
  group?: string;
  place?: string;
  guide?: string;
};

export function planMapHref(selection: PlanMapSelection & { plan?: string; story?: boolean }) {
  const params = new URLSearchParams({ nearby: selection.outside ? "on" : "off" });
  if (selection.group) params.set("group", selection.group);
  if (selection.place) params.set("place", selection.place);
  if (selection.guide) params.set("guide", selection.guide);
  if (selection.plan) params.set("plan", selection.plan);
  if (selection.story) params.set("view", "story");
  return "/plans?" + params + (selection.plan ? "#selected-plan" : "#catalog");
}
