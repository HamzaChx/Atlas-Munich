export type PlanMapPin = {
  id: string;
  label: string;
  position: [number, number];
  areas: readonly string[];
  outside?: boolean;
  radius?: number;
};

export const planMapPins: readonly PlanMapPin[] = [
  {
    id: "centre",
    label: "Altstadt & Lehel",
    position: [48.136, 11.584],
    radius: 1550,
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
    position: [48.166, 11.561],
    radius: 2300,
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
    position: [48.149, 11.495],
    radius: 2800,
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
    position: [48.105, 11.555],
    radius: 2050,
    areas: ["Sendling", "Giesing"],
  },
  {
    id: "haidhausen",
    label: "Haidhausen & east",
    position: [48.13, 11.624],
    radius: 1850,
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
    position: [48.132, 11.695],
    radius: 2000,
    areas: ["Riem", "Riem & Trudering"],
  },
  {
    id: "oberschleissheim",
    label: "Oberschleißheim",
    position: [48.253, 11.559],
    outside: true,
    areas: ["Oberschleißheim"],
  },
  { id: "poing", label: "Poing", position: [48.17, 11.809], outside: true, areas: ["Poing"] },
  {
    id: "starnberg",
    label: "Starnberg",
    position: [47.998, 11.346],
    outside: true,
    areas: ["Starnberg"],
  },
  {
    id: "ammersee",
    label: "Herrsching & Andechs",
    position: [47.997, 11.177],
    outside: true,
    areas: ["Herrsching", "Herrsching & Andechs"],
  },
  { id: "dachau", label: "Dachau", position: [48.26, 11.434], outside: true, areas: ["Dachau"] },
  {
    id: "freising",
    label: "Freising",
    position: [48.397, 11.743],
    outside: true,
    areas: ["Freising"],
  },
  {
    id: "bruck",
    label: "Fürstenfeldbruck",
    position: [48.177, 11.256],
    outside: true,
    areas: ["Fürstenfeldbruck"],
  },
  {
    id: "tegernsee",
    label: "Tegernsee",
    position: [47.713, 11.756],
    outside: true,
    areas: ["Tegernsee"],
  },
  { id: "murnau", label: "Murnau", position: [47.678, 11.201], outside: true, areas: ["Murnau"] },
];
