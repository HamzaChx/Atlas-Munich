import type { Icon as AppIcon } from "@phosphor-icons/react";
import {
  BookOpenIcon,
  CowIcon,
  CoffeeIcon,
  BreadIcon,
  BarbellIcon,
  MoonStarsIcon,
  BasketIcon,
  TreeIcon,
  ForkKnifeIcon,
  MusicNotesIcon,
} from "@phosphor-icons/react/dist/ssr";

/* The five brand hues, one per place category family */
export type PlaceAccent = "terra" | "saffron" | "green" | "blue" | "plum";

/* One hue per place category, shared by the page filters, the browser and the
   map. `key` lets non-Tailwind consumers (the Leaflet markers) reach the same
   `--acc-*` token, so a colour means the same thing everywhere on the page. */
export interface PlaceAccentStyles {
  key: PlaceAccent;
  /** accent text colour */
  text: string;
  /** solid accent fill, for dots and rails */
  dot: string;
  /** soft surface, for selected rows and the spotlight plate */
  tint: string;
}

const terra: PlaceAccentStyles = {
  key: "terra",
  text: "text-acc-terra",
  dot: "bg-acc-terra",
  tint: "bg-tint-terra",
};
const saffron: PlaceAccentStyles = {
  key: "saffron",
  text: "text-acc-saffron",
  dot: "bg-acc-saffron",
  tint: "bg-tint-saffron",
};
const green: PlaceAccentStyles = {
  key: "green",
  text: "text-acc-green",
  dot: "bg-acc-green",
  tint: "bg-tint-green",
};
const blue: PlaceAccentStyles = {
  key: "blue",
  text: "text-acc-blue",
  dot: "bg-acc-blue",
  tint: "bg-tint-blue",
};
const plum: PlaceAccentStyles = {
  key: "plum",
  text: "text-acc-plum",
  dot: "bg-acc-plum",
  tint: "bg-tint-plum",
};

export const placeAccents: Record<string, PlaceAccentStyles> = {
  restaurant: terra,
  butcher: terra,
  cafe: saffron,
  bakery: saffron,
  grocery: green,
  mosque: green,
  "study-spot": blue,
  /* The leisure family shares plum, so "somewhere to go and do something"
     reads as one group against the food, faith and study hues. */
  sport: plum,
  leisure: plum,
  park: green,
};

export const fallbackAccent: PlaceAccentStyles = {
  key: "green",
  text: "text-zellige",
  dot: "bg-zellige",
  tint: "bg-zellige-soft",
};

/* The glyph a category wears, in the browser index and on its map marker */
export const placeIcons: Record<string, AppIcon> = {
  restaurant: ForkKnifeIcon,
  butcher: CowIcon,
  cafe: CoffeeIcon,
  bakery: BreadIcon,
  grocery: BasketIcon,
  mosque: MoonStarsIcon,
  "study-spot": BookOpenIcon,
  sport: BarbellIcon,
  leisure: MusicNotesIcon,
  park: TreeIcon,
};
