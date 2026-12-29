"use client";

// ============================================
// Atlas Munich – places explorer
//
// Everything around the map: one search, one "near me" switch and five topics.
// The map shows either a topic or the search results, never a mix of both, so
// a reader always knows why a pin is there. Places arrive already localized
// from the server component, so the ~46 KB `placesData` namespace never has to
// reach the browser.
// ============================================

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { track } from "@vercel/analytics";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

import { LocationControl, PlacesMap } from "@/components/shared";
import { useActiveFilterRow } from "@/hooks/useActiveFilterRow";
import { useGeolocation } from "@/hooks/useGeolocation";
import { useRoadRoute } from "@/hooks/useRoadRoute";
import { Link } from "@/i18n/navigation";
import { haversineDistanceKm } from "@/lib/geo";
import { planItinerary, itineraryPath, MAX_STOPS } from "@/lib/itinerary";
import { multiStopDirectionsUrl } from "@/lib/maps";
import type { Place, PlaceCategory } from "@/types";
import { PlaceSearch } from "./PlaceSearch";
import {
  DEFAULT_TOPIC,
  TOPICS,
  placesInTopic,
  searchPlacesByText,
  topicOf,
  type TopicKey,
} from "./topics";

/* A distance limit can leave the map empty. The closest few never do. */
const NEAREST_COUNT = 10;

// A stable reference for "no trip stops", so the map's clustering memo
// (keyed on this array's identity) does not recompute every render just
// because an empty trip produces a fresh `[]` literal each time.
const NO_TRIP_DESTINATIONS: Place[] = [];

/** Plural names in the reader's language, for the legend and the search. */
const CATEGORY_LABEL_KEYS: Record<PlaceCategory, string> = {
  restaurant: "restaurants",
  cafe: "cafes",
  grocery: "groceries",
  bakery: "bakeries",
  butcher: "butchers",
  mosque: "mosques",
  "study-spot": "studySpots",
  sport: "sport",
  leisure: "leisure",
  park: "parks",
};

/* `?category=` and `?q=` let links elsewhere on the site land here already
   filtered. Only this component reads them, behind its own Suspense boundary:
   wrapping the whole explorer in it made the static prerender ship /map
   without its toolbar. */
function UrlFilters({ onChange }: { onChange: (category: string | null, query: string) => void }) {
  const searchParams = useSearchParams();
  const category = searchParams.get("category");
  const query = searchParams.get("q") ?? "";

  /* Also follows the params when they change under us: arriving from a search
     result while already on /map is a navigation, not a remount. */
  useEffect(() => {
    onChange(category, query);
  }, [category, query, onChange]);

  return null;
}

export function PlacesExplorer({ places, title }: { places: Place[]; title: string }) {
  const t = useTranslations("places");
  const [topic, setTopic] = useState<TopicKey>(DEFAULT_TOPIC);
  const [query, setQuery] = useState("");
  /** One place chosen from the suggestions, or named exactly by a link. */
  const [pickedSlug, setPickedSlug] = useState<string | null>(null);
  const searching = query.trim().length > 0;
  const topicRow = useActiveFilterRow(searching ? null : topic);

  const search = useCallback((next: string) => {
    setQuery(next);
    setPickedSlug(null);
  }, []);

  const applyUrlFilters = useCallback(
    (category: string | null, urlQuery: string) => {
      setTopic(topicOf(category));
      setQuery(urlQuery);
      setPickedSlug(places.find((place) => place.name === urlQuery)?.slug ?? null);
    },
    [places]
  );

  const geolocation = useGeolocation();
  const [consentOpen, setConsentOpen] = useState(false);
  /* Kept apart from the permission itself: allowing location from a pin's
     "Directions" must not also hide every place that is further away. */
  const [nearMe, setNearMe] = useState(false);
  const showNearest = nearMe && geolocation.coords !== null;

  const requestLocation = () => {
    track("places_location_request");
    geolocation.request();
  };

  /* From a pin's popup, wait until the click is over. Asking at once swaps out
     the button mid-click, which Leaflet then reads as a click on the empty map:
     it closed the popup and the route was never drawn. */
  const requestLocationFromPin = () => {
    window.setTimeout(requestLocation, 0);
  };

  const requestNearMe = () => {
    setNearMe(true);
    requestLocation();
  };

  const turnOffNearMe = () => {
    track("places_location_cleared");
    setNearMe(false);
    setConsentOpen(false);
    geolocation.clear();
  };

  const handleConsentOpenChange = (open: boolean) => {
    // Location is already on, from a pin's "Directions": nothing left to ask.
    if (open && geolocation.coords) {
      setNearMe(true);
      return;
    }
    setConsentOpen(open);
    // Closed without allowing it: a later permission must not switch this on.
    if (!open && geolocation.status !== "locating") setNearMe(false);
  };

  // Track only the outcome, never the coordinates themselves.
  useEffect(() => {
    if (geolocation.status === "granted") track("places_location_granted");
    else if (["denied", "timeout", "unavailable", "error"].includes(geolocation.status)) {
      track("places_location_failed", { reason: geolocation.status });
    }
  }, [geolocation.status]);

  // Distance is computed fresh from the visitor's in-memory coordinates
  // against each place's already-public lat/lng — nothing here is persisted
  // or sent anywhere.
  const placesWithDistance = useMemo(() => {
    if (!geolocation.coords) return places;
    const origin = geolocation.coords;
    return places.map((place) =>
      typeof place.lat === "number" && typeof place.lng === "number"
        ? { ...place, distanceKm: haversineDistanceKm(origin, { lat: place.lat, lng: place.lng }) }
        : place
    );
  }, [places, geolocation.coords]);

  /* Trip stops are held as slugs, not Place objects, so toggling one does not
     depend on which filtered list it came from. */
  const [tripSlugs, setTripSlugs] = useState<string[]>([]);

  const removeTripStop = useCallback((slug: string) => {
    setTripSlugs((current) => current.filter((s) => s !== slug));
  }, []);

  /* Tapping "Directions" is now what builds the trip: it should never remove
     a stop that is already there, only ever add one, and do nothing (rather
     than silently drop the oldest stop) once the trip is full. */
  const addTripStop = useCallback((slug: string) => {
    setTripSlugs((current) =>
      current.includes(slug) || current.length >= MAX_STOPS ? current : [...current, slug]
    );
  }, []);

  const tripStops = useMemo(
    () =>
      tripSlugs
        .map((slug) => places.find((place) => place.slug === slug))
        .filter((place): place is Place => Boolean(place)),
    [tripSlugs, places]
  );

  /* Stops carry their distance from the reader so the planner can order from
     where they actually are, not from the first thing they tapped. */
  const tripStopsWithDistance = useMemo(
    () => tripStops.map((stop) => placesWithDistance.find((p) => p.slug === stop.slug) ?? stop),
    [tripStops, placesWithDistance]
  );

  /* Ordering comes from a straight-line nearest-neighbour walk, computed once
     here and reused for the map's fallback path, the real-route request, and
     the Google Maps hand-off, so all three always agree on stop order. */
  const tripItinerary = useMemo(() => {
    if (tripStopsWithDistance.length === 0) return null;
    return planItinerary(tripStopsWithDistance, geolocation.coords);
  }, [tripStopsWithDistance, geolocation.coords]);

  const routePath = useMemo(
    () => (tripItinerary ? itineraryPath(tripItinerary, geolocation.coords) : undefined),
    [tripItinerary, geolocation.coords]
  );

  /* The same stops as real street geometry. What gets drawn follows actual
     roads; `routePath` above is only the fallback the map falls back to
     while this is loading or if routing is unavailable. */
  const tripWaypoints = useMemo(
    () =>
      routePath && routePath.length > 1 ? routePath.map(([lat, lng]) => ({ lat, lng })) : null,
    [routePath]
  );
  const {
    route: tripRoute,
    status: tripRouteStatus,
    error: tripRouteError,
    retry: retryTripRoute,
  } = useRoadRoute(tripWaypoints);

  /* One source of truth for "real road distance to this stop", read by both
     the Trip Planner panel and the map's popup. `tripRoute.legs` carries no
     place identifiers of its own, but it was fetched from the exact ordered
     waypoints `tripItinerary` produces, so leg `i` here is leg `i` there —
     the length check is what guards against pairing a stale route with a
     itinerary that has since gained or lost a stop. Computing this once and
     handing both consumers the same map, rather than each zipping legs to
     stops on its own, is what keeps the pin popup and the trip panel from
     ever quoting two different distances for the same place again. */
  const tripLegDistanceKm = useMemo(() => {
    if (!tripItinerary || !tripRoute || tripRoute.legs.length !== tripItinerary.legs.length) {
      return null;
    }
    const bySlug: Record<string, number> = {};
    tripItinerary.legs.forEach((leg, index) => {
      bySlug[leg.to.slug] = tripRoute.legs[index].distanceKm;
    });
    return bySlug;
  }, [tripItinerary, tripRoute]);

  // `tripLegDistanceKm` is only ever non-null when it was built from this
  // exact `tripRoute`, so its presence alone is enough to trust the total.
  const totalRoadKm = tripLegDistanceKm && tripRoute ? tripRoute.distanceKm : null;

  /* A single-tap hand-off to real turn-by-turn navigation for the trip as it
     stands right now, reachable straight from a place's popup. */
  const tripMapsUrl = useMemo(
    () => (tripItinerary ? multiStopDirectionsUrl(tripItinerary.stops, geolocation.coords) : null),
    [tripItinerary, geolocation.coords]
  );

  const categoryLabels = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(CATEGORY_LABEL_KEYS).map(([key, label]) => [key, t(`filters.${label}`)])
      ),
    [t]
  );

  const matches = useMemo(
    () =>
      searchPlacesByText(placesWithDistance, query, (place) => [
        categoryLabels[place.category],
        ...place.tags.filter((tag) => t.has(`cuisines.${tag}`)).map((tag) => t(`cuisines.${tag}`)),
      ]),
    [placesWithDistance, query, categoryLabels, t]
  );

  const shownPlaces = useMemo(() => {
    if (pickedSlug) return placesWithDistance.filter((place) => place.slug === pickedSlug);
    const found = searching ? matches : placesInTopic(placesWithDistance, topic);
    if (!showNearest) return found;
    return [...found]
      .sort((a, b) => (a.distanceKm ?? Infinity) - (b.distanceKm ?? Infinity))
      .slice(0, NEAREST_COUNT);
  }, [pickedSlug, placesWithDistance, searching, matches, topic, showNearest]);

  return (
    <div className="page-shell pb-12 pt-4 sm:pb-16 sm:pt-10">
      <Suspense fallback={null}>
        <UrlFilters onChange={applyUrlFilters} />
      </Suspense>

      <div className="flex items-center justify-between gap-6">
        <h1 className="display-title max-sm:sr-only">{title}</h1>
        <div className="flex min-w-0 items-center gap-2 max-sm:w-full">
          <PlaceSearch
            query={query}
            matches={matches}
            categoryLabels={categoryLabels}
            onQuery={search}
            onPick={(place) => {
              setQuery(place.name);
              setPickedSlug(place.slug);
            }}
          />
          <LocationControl
            active={showNearest}
            count={shownPlaces.length}
            status={geolocation.status}
            isSupported={geolocation.isSupported}
            open={consentOpen && !geolocation.coords}
            onOpenChange={handleConsentOpenChange}
            onRequest={requestNearMe}
            onTurnOff={turnOffNearMe}
          />
        </div>
      </div>

      {/* One scrolling line on phones, wrapping from sm up. */}
      <div
        ref={topicRow}
        role="group"
        aria-label={t("topicsLabel")}
        className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:mx-0 sm:mt-5 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {TOPICS.map(({ key, icon: Icon }) => (
          <button
            key={key}
            type="button"
            aria-pressed={!searching && topic === key}
            onClick={() => {
              setTopic(key);
              search("");
            }}
            className="atlas-filter whitespace-nowrap"
          >
            <Icon size={18} aria-hidden="true" />
            {t(`topics.${key}`)}
          </button>
        ))}
      </div>

      <div className="mt-3 sm:mt-4">
        <PlacesMap
          places={shownPlaces}
          categoryLabels={categoryLabels}
          userLocation={geolocation.coords}
          routePath={routePath}
          tripRoute={tripRoute}
          tripRouteStatus={tripRouteStatus}
          tripRouteError={tripRouteError}
          onRetryTripRoute={retryTripRoute}
          tripSlugs={tripSlugs}
          tripDestinations={tripItinerary?.stops ?? NO_TRIP_DESTINATIONS}
          tripLegDistanceKm={tripLegDistanceKm}
          onAddToTrip={addTripStop}
          tripFull={tripSlugs.length >= MAX_STOPS}
          tripMapsUrl={tripMapsUrl}
          locationStatus={geolocation.status}
          isLocationSupported={geolocation.isSupported}
          onRequestLocation={requestLocationFromPin}
          tripItinerary={tripItinerary}
          onRemoveTripStop={removeTripStop}
          onClearTrip={() => setTripSlugs([])}
          totalRoadKm={totalRoadKm}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <p className="text-zinc-700">
          {t("cta.title")}{" "}
          <Link
            href="/community#contribute"
            className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-zellige underline-offset-4 hover:underline"
          >
            {t("cta.button")} <ArrowRightIcon size={16} aria-hidden="true" />
          </Link>
        </p>
        <p className="max-w-[44rem] text-sm text-zinc-600 [&_a:hover]:text-zellige [&_a]:underline [&_a]:underline-offset-2">
          {t.rich("attribution", {
            osm: (chunks) => (
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
              >
                {chunks}
              </a>
            ),
            odbl: (chunks) => (
              <a
                href="https://opendatacommons.org/licenses/odbl/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {chunks}
              </a>
            ),
          })}
        </p>
      </div>
    </div>
  );
}
