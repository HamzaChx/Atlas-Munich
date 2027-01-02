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
import {
  catalogHref,
  catalogPlanHref,
  filterParams,
  PlanCatalog,
  type CatalogQuery,
} from "@/components/resident/PlanCatalog";
import { stories, StoryImage } from "@/components/resident/ResidentPlans";
import { planAreas, planDuration, residentPlans, type ResidentPlan } from "@/data/resident-plans";
import { matchPlans } from "@/lib/resident-planner";

export const metadata: Metadata = {
  title: "Plans for Munich",
  robots: { index: false, follow: false },
};
type Search = CatalogQuery & {
  plan?: string;
  view?: string;
};
const pageSize = 12;

function directions(name: string) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name);
}

function PlanDetail({
  plan,
  showStory,
  query,
  page,
}: {
  plan: ResidentPlan;
  showStory: boolean;
  query: CatalogQuery;
  page: number;
}) {
  const editorial = stories.find((story) => story.id === plan.id);
  const start = plan.stops[0];
  const optional = plan.stops.find((stop) => stop.optional);
  const quickHref = catalogPlanHref(query, page, plan.id);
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
          href={catalogHref(query, page)}
          className="mb-3 hidden min-h-9 items-center gap-2 text-sm font-semibold text-zellige hover:underline md:inline-flex"
        >
          <ArrowLeftIcon size={16} aria-hidden="true" /> Back to results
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
          href={catalogPlanHref(query, page, plan.id, true)}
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

function interleaveAreas(plans: ResidentPlan[]) {
  const groups = new Map<string, ResidentPlan[]>();
  for (const plan of plans) {
    const group = groups.get(plan.area);
    if (group) group.push(plan);
    else groups.set(plan.area, [plan]);
  }
  const areas = [...groups.values()];
  const rounds = Math.max(0, ...areas.map((area) => area.length));
  return Array.from({ length: rounds }, (_, index) =>
    areas.flatMap((area) => area.slice(index, index + 1))
  ).flat();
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
  const search = typeof query.q === "string" ? query.q.slice(0, 100).trim() : "";
  const matches = matchPlans(
    {
      area: typeof query.area === "string" ? query.area : "",
      minutes: Number(query.time) || 0,
      free: query.free === "on",
      indoors: query.indoors === "on",
      nearby: query.nearby === "on" ? true : query.nearby === "off" ? false : undefined,
    },
    search,
    typeof query.theme === "string" ? query.theme : "",
    true
  );
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(query.page) || 1)));
  const isDefaultBrowse = filterParams(query).size === 0;
  const ordered = isDefaultBrowse ? interleaveAreas(matches) : matches;
  const visible = ordered.slice((page - 1) * pageSize, page * pageSize);
  const outsideCount = residentPlans.filter((plan) => plan.travel).length;

  return (
    <div className="page-shell py-9 lg:py-14">
      <Link
        href="/this-week"
        className="mb-3 inline-flex min-h-11 items-center font-semibold text-zellige hover:underline"
      >
        This week in Munich
      </Link>
      <h1 className="display-title">Plans for Munich</h1>
      <div className="mt-6 mb-10 grid items-start gap-4 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <section
          aria-labelledby="browse-start-heading"
          className="rounded-3xl bg-[#16315b] px-5 pt-5 pb-3 text-white sm:px-7 sm:pt-7"
        >
          <h2 id="browse-start-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">
            Pick a ready-made outing
          </h2>
          <p className="mt-2 max-w-prose text-[#deeaff]">
            Each guide has a route to follow, with stops, costs and directions.
          </p>
          <div className="mt-4 divide-y divide-white/20 border-t border-white/20">
            <Link
              href="/plans?nearby=off#catalog"
              className="group flex min-h-16 items-center gap-3 hover:underline"
            >
              <MapPinIcon
                size={22}
                weight="duotone"
                className="shrink-0 text-[#9dc9ff]"
                aria-hidden="true"
              />
              <span className="font-bold">In Munich</span>
              <span className="ml-auto text-sm text-[#deeaff]">
                {residentPlans.length - outsideCount} outings
              </span>
              <ArrowRightIcon size={17} aria-hidden="true" />
            </Link>
            <Link
              href="/plans?nearby=on#catalog"
              className="group flex min-h-16 items-center gap-3 hover:underline"
            >
              <TrainIcon
                size={22}
                weight="duotone"
                className="shrink-0 text-[#a6e3d2]"
                aria-hidden="true"
              />
              <span className="font-bold">Outside Munich</span>
              <span className="ml-auto text-sm text-[#deeaff]">{outsideCount} day trips</span>
              <ArrowRightIcon size={17} aria-hidden="true" />
            </Link>
          </div>
        </section>
        <PlanAssistant areas={planAreas} selected={active?.id} />
      </div>
      {active && (
        <PlanDetail plan={active} showStory={query.view === "story"} query={query} page={page} />
      )}
      <PlanCatalog
        query={query}
        search={search}
        count={matches.length}
        page={page}
        pages={pages}
        visible={visible}
      />
    </div>
  );
}
