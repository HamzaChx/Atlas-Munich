import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalendarBlankIcon,
  ClockIcon,
  MapPinIcon,
  TrainIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { PlanAssistant } from "@/components/resident/PlanAssistant";
import { PlanMap } from "@/components/resident/PlanMap";
import { stories, StoryImage } from "@/components/resident/ResidentPlans";
import { planAreas, planDuration, residentPlans, type ResidentPlan } from "@/data/resident-plans";
import {
  planMapHref,
  planMapPins,
  type MapPlace,
  type PlanMapSelection,
} from "@/data/resident-plan-map";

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

function directions(name: string) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name);
}

function PlanDetail({
  plan,
  showStory,
  selection,
}: {
  plan: ResidentPlan;
  showStory: boolean;
  selection: PlanMapSelection;
}) {
  const editorial = stories.find((story) => story.id === plan.id);
  const start = plan.stops[0];
  const optional = plan.stops.find((stop) => stop.optional);
  const quickHref = planMapHref({ ...selection, plan: plan.id });
  const facts = [
    [plan.travel ? "Time on site" : "Duration", "About " + planDuration(plan.minutes), ClockIcon],
    ["Cost", plan.id === "sunday-art" ? "€1 on Sunday" : plan.cost, CalendarBlankIcon],
    ["Start here", start.name, MapPinIcon],
  ] as const;

  return (
    <article
      id="selected-plan"
      className="mb-12 scroll-mt-24 rounded-2xl border border-border bg-white"
    >
      <header className="p-5 sm:p-8">
        <Link
          href={planMapHref(selection)}
          className="mb-3 inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-zellige hover:underline"
        >
          <ArrowLeftIcon size={16} aria-hidden="true" /> Back to the map
        </Link>
        <p className="text-sm font-bold text-zellige">
          {plan.area} · {plan.theme}
        </p>
        <h2
          id={plan.id}
          className="mt-1 scroll-mt-24 text-balance text-3xl font-semibold tracking-tight sm:text-5xl"
        >
          {plan.title}
        </h2>
        <dl className="mt-5 grid gap-3 sm:grid-cols-3">
          {facts.map(([label, value, Icon]) => (
            <div key={label} className="border-t border-border pt-3">
              <dt className="flex items-center gap-1.5 text-sm font-semibold text-zinc-600">
                <Icon size={17} aria-hidden="true" />
                {label}
              </dt>
              <dd className="mt-1 font-bold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-zinc-700">
          <strong>{plan.weather}</strong>
          {optional && <span>Optional: {optional.name}</span>}
          <a
            className="inline-flex min-h-9 items-center gap-1 font-semibold text-zellige hover:underline"
            href={directions(plan.travel ? start.name : start.name + ", Munich")}
          >
            Directions to the first stop <ArrowUpRightIcon size={15} aria-hidden="true" />
          </a>
        </div>
        {plan.travel && (
          <div className="mt-4 rounded-xl bg-zellige-soft p-4 text-sm">
            <p className="flex items-center gap-2 font-bold text-zellige">
              <TrainIcon size={18} aria-hidden="true" /> Getting there from Munich
            </p>
            <p className="mt-1">
              Take the {plan.travel.service} from München Hbf to {plan.travel.arrival}. About{" "}
              {planDuration(plan.travel.railMinutes)} by train each way. {plan.travel.onward}
            </p>
            <p className="mt-1 text-zinc-700">
              Travel time and fares are separate from the outing estimates.
            </p>
            <a
              href={plan.travel.href}
              className="mt-1 inline-flex min-h-9 items-center gap-1 font-semibold text-zellige hover:underline"
            >
              Check trains and connections <ArrowUpRightIcon size={15} aria-hidden="true" />
            </a>
          </div>
        )}
      </header>
      <nav aria-label="Plan view" className="flex gap-2 border-y border-border px-5 py-2 sm:px-8">
        <Link
          aria-current={showStory ? undefined : "page"}
          href={quickHref}
          scroll={false}
          className={
            "inline-flex min-h-11 items-center rounded-lg px-4 font-bold " +
            (showStory ? "text-zellige" : "bg-zellige text-white")
          }
        >
          Quick plan
        </Link>
        <Link
          aria-current={showStory ? "page" : undefined}
          href={planMapHref({ ...selection, plan: plan.id, story: true })}
          scroll={false}
          className={
            "inline-flex min-h-11 items-center rounded-lg px-4 font-bold " +
            (showStory ? "bg-zellige text-white" : "text-zellige")
          }
        >
          Story
        </Link>
      </nav>
      <div className="p-5 sm:p-8">
        {showStory ? (
          <div className="mx-auto max-w-[640px] space-y-4">
            {editorial && <StoryImage story={editorial} />}
            {(editorial
              ? editorial.chapters.map((chapter) => chapter[1])
              : plan.story.split("\n\n")
            ).map((text) => (
              <p key={text} className="text-lg leading-relaxed text-zinc-700">
                {text}
              </p>
            ))}
            <Link
              href={quickHref}
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
            >
              See the stops and sources <ArrowRightIcon size={17} aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <>
            <ol className="divide-y divide-border">
              {plan.stops.map((stop, index) => (
                <li
                  key={stop.id}
                  className="grid grid-cols-[2rem_1fr] items-start gap-3 py-3 sm:grid-cols-[2rem_1fr_auto]"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-8 place-items-center rounded-full bg-zellige-soft font-bold text-zellige"
                  >
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-bold">
                      {stop.name}{" "}
                      {stop.optional && (
                        <span className="ml-1 text-sm font-medium text-zinc-600">· Optional</span>
                      )}
                    </h3>
                    <p className="mt-1 text-zinc-600">{stop.note}</p>
                  </div>
                  <a
                    className="col-start-2 inline-flex min-h-9 items-center gap-1 font-semibold text-zellige hover:underline sm:col-start-3"
                    href={stop.source}
                  >
                    Official info <ArrowUpRightIcon size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-zinc-600">
              Total time is an estimate. Use the official links for current hours, ticket prices and
              reservations.
            </p>
          </>
        )}
      </div>
    </article>
  );
}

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
          travel:
            plan.travel &&
            plan.travel.service +
              " to " +
              plan.travel.arrival +
              " · about " +
              planDuration(plan.travel.railMinutes) +
              " each way" +
              (plan.travel.bus ? ", plus bus" : ""),
        });
        places.set(start.id, place);
      }
      return { id: pin.id, label: pin.label, count: outings.length, places: [...places.values()] };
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
