import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowRightIcon, MapPinIcon, TrainIcon } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { PlanAssistant } from "@/components/resident/PlanAssistant";
import { PlanMap } from "@/components/resident/PlanMap";
import { PlanDetail } from "@/components/resident/PlanDetail";
import { planAreas, planDuration, residentPlans } from "@/data/resident-plans";
import { planMapPins, type MapPlace } from "@/data/resident-plan-map";
import { tripPlacePositions } from "@/data/resident-trip-places";

export const metadata: Metadata = {
  title: "Plans for Munich",
  robots: { index: false, follow: false },
};
type Search = {
  plan?: string;
  view?: string;
  nearby?: string;
  group?: string;
  place?: string;
  guide?: string;
  area?: string;
};

function placeKind(name: string, setting: string): MapPlace["kind"] {
  if (/flugwerft/i.test(name)) return "aviation";
  if (/bibliothek|library/i.test(name)) return "library";
  if (/lichtspiele|cinema|kino/i.test(name)) return "cinema";
  if (/markt/i.test(name)) return "market";
  if (/caf[eé]/i.test(name)) return "cafe";
  if (/museum|kunst|pinakothek|galerie|schack/i.test(name)) return "culture";
  return setting === "Outdoors" ? "park" : "venue";
}

function mapRegions(outside: boolean) {
  return planMapPins
    .filter((pin) => Boolean(pin.outside) === outside)
    .map((pin) => {
      const outings = residentPlans.filter((plan) => pin.areas.includes(plan.area));
      const places = new Map<string, MapPlace>();
      for (const plan of outings) {
        const start = plan.stops[0];
        const place = places.get(start.id) ?? {
          id: start.id,
          label: start.name,
          kind: placeKind(start.name, start.setting),
          guides: [],
          position: tripPlacePositions[start.id],
        };
        place.guides.push({
          id: plan.id,
          title: plan.title,
          area: plan.area,
          theme: plan.theme,
          duration: planDuration(plan.minutes),
          cost: plan.cost,
          route: plan.stops
            .map((stop) => stop.name + (stop.optional ? " (optional)" : ""))
            .join(" → "),
          travel: plan.travel && "About " + plan.travel.railMinutes + " min from Munich",
        });
        places.set(start.id, place);
      }
      return {
        id: pin.id,
        label: pin.label,
        count: outings.length,
        minutes: outings[0]?.travel?.railMinutes,
        places: [...places.values()],
      };
    });
}

export default async function PlansPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Search>;
}) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

  const query = await searchParams;
  const active = residentPlans.find((plan) => plan.id === query.plan);
  const targetArea = active?.area ?? query.area;
  const group =
    planMapPins.find((pin) => pin.id === query.group) ??
    planMapPins.find((pin) => targetArea && pin.areas.includes(targetArea));
  const outside = group ? Boolean(group.outside) : query.nearby === "on";
  const outsideCount = residentPlans.filter((plan) => plan.travel).length;
  const regions = mapRegions(outside);
  const selection = {
    outside,
    group: group?.id,
    place: query.place ?? active?.stops[0].id,
    guide: active?.id ?? query.guide,
  };

  return (
    <div className="page-shell py-9 lg:py-14">
      <header className="mb-5 text-center">
        <h1 className="display-title">Plans for Munich</h1>
      </header>
      <div className="mx-auto mb-10 max-w-3xl">
        <PlanAssistant
          areas={planAreas}
          selected={active?.id}
          surpriseNearby={query.nearby ? outside : undefined}
        />
      </div>
      {active && (
        <PlanDetail plan={active} showStory={query.view === "story"} selection={selection} />
      )}
      <section id="catalog" aria-labelledby="browse-start-heading" className="scroll-mt-24">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="browse-start-heading" className="display-section">
              Pick a ready-made outing
            </h2>
            <p className="mt-2 text-zinc-700">
              Each guide has a route to follow, with stops, costs and directions.
            </p>
          </div>
          <nav
            aria-label="Map area"
            className="flex flex-wrap gap-1 rounded-xl border border-border bg-white p-1"
          >
            <Link
              href="/plans?nearby=off#catalog"
              aria-current={!outside ? "page" : undefined}
              className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm text-zellige hover:bg-zellige-soft aria-[current=page]:bg-[#19335d] aria-[current=page]:text-white"
            >
              <MapPinIcon size={18} weight="duotone" aria-hidden="true" />
              <span className="font-bold">In Munich</span>
              <span>{residentPlans.length - outsideCount} outings</span>
            </Link>
            <Link
              href="/plans?nearby=on#catalog"
              aria-current={outside ? "page" : undefined}
              className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm text-zellige hover:bg-zellige-soft aria-[current=page]:bg-[#20644d] aria-[current=page]:text-white"
            >
              <TrainIcon size={18} weight="duotone" aria-hidden="true" />
              <span className="font-bold">Outside Munich</span>
              <span>{outsideCount} day trips</span>
            </Link>
          </nav>
        </div>
        <PlanMap
          key={JSON.stringify(selection)}
          regions={regions}
          outside={outside}
          initialRegion={selection.group}
          initialPlace={selection.place}
          initialGuide={selection.guide}
        />
      </section>
      <Link
        href="/this-week"
        className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-zellige hover:underline"
      >
        This week in Munich <ArrowRightIcon size={16} aria-hidden="true" />
      </Link>
    </div>
  );
}
