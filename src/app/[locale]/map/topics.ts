// ============================================
// Atlas Munich – what a reader can look for on the map
//
// The data has ten categories, several with only one to five places. Five
// topics cover all of them. The categories keep their own pin colour and their
// own line in the map's legend, so nothing is lost by grouping them here.
// ============================================

import type { Icon } from "@phosphor-icons/react";
import {
  BasketIcon,
  BookOpenIcon,
  ForkKnifeIcon,
  MoonStarsIcon,
  TreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import { fold } from "@/lib/search/text";
import type { Place, PlaceCategory } from "@/types";

export const TOPICS = [
  { key: "food", icon: ForkKnifeIcon, categories: ["restaurant"] },
  { key: "groceries", icon: BasketIcon, categories: ["butcher", "grocery"] },
  { key: "mosques", icon: MoonStarsIcon, categories: ["mosque"] },
  { key: "study", icon: BookOpenIcon, categories: ["study-spot", "cafe", "bakery"] },
  { key: "leisure", icon: TreeIcon, categories: ["park", "sport", "leisure"] },
] as const satisfies readonly { key: string; icon: Icon; categories: PlaceCategory[] }[];

export type TopicKey = (typeof TOPICS)[number]["key"];

export const DEFAULT_TOPIC: TopicKey = "food";

/** The topic a `?category=` link lands on. */
export function topicOf(category: string | null): TopicKey {
  return (
    TOPICS.find(({ categories }) => (categories as readonly string[]).includes(category ?? ""))
      ?.key ?? DEFAULT_TOPIC
  );
}

export function placesInTopic(places: Place[], topic: TopicKey): Place[] {
  const categories = TOPICS.find(({ key }) => key === topic)!.categories as readonly string[];
  return places.filter((place) => categories.includes(place.category));
}

/**
 * Every place that matches all the typed words, best match first: names that
 * start with the query, then names that contain it, then everything else
 * (street, district, dish, type of place). Accents do not matter.
 *
 * `labels` adds words in the reader's language: the tags are English only, so
 * without it "türkisch" or "boucherie" would find nothing.
 */
export function searchPlacesByText(
  places: Place[],
  query: string,
  labels: (place: Place) => string[]
): Place[] {
  const needle = fold(query.trim());
  const words = needle.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  const rank = (place: Place) => {
    const name = fold(place.name);
    if (name.startsWith(needle)) return 0;
    return name.includes(needle) ? 1 : 2;
  };

  return places
    .filter((place) => {
      const text = fold(
        [
          place.name,
          place.address,
          place.district,
          place.description,
          ...place.tags,
          ...labels(place),
        ]
          .filter(Boolean)
          .join(" ")
      );
      return words.every((word) => text.includes(word));
    })
    .map((place) => ({ place, rank: rank(place) }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ place }) => place);
}
