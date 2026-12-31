import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalendarBlankIcon,
  ClockIcon,
  MapPinIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { PlanAssistant } from "@/components/resident/PlanAssistant";
import { stories, StoryImage } from "@/components/resident/ResidentPlans";
import {
  planAreas,
  planHref,
  residentPlans,
  themes,
  type ResidentPlan,
} from "@/data/resident-plans";
import { matchPlans } from "@/lib/resident-planner";

export const metadata: Metadata = {
  title: "Plans for Munich",
  robots: { index: false, follow: false },
};
type Search = {
  plan?: string;
  view?: string;
  area?: string;
  theme?: string;
  q?: string;
  page?: string;
  time?: string;
  free?: string;
  indoors?: string;
};
const pageSize = 12;

function directions(name: string) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name + " Munich");
}

function PlanDetail({ plan, showStory }: { plan: ResidentPlan; showStory: boolean }) {
  const editorial = stories.find((story) => story.id === plan.id);
  const start = plan.stops[0];
  const optional = plan.stops.find((stop) => stop.optional);
  const base = "/plans?plan=" + plan.id;
  const facts = [
    ["Duration", "About " + plan.minutes + " min", ClockIcon],
    ["Cost", plan.id === "sunday-art" ? "€1 on Sunday" : plan.cost, CalendarBlankIcon],
    ["Start here", start.name, MapPinIcon],
  ] as const;

  return (
    <article
      id="selected-plan"
      className="mb-12 scroll-mt-24 rounded-2xl border border-border bg-white"
    >
      <header className="p-5 sm:p-8">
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
            href={directions(start.name)}
          >
            Directions to the first stop <ArrowUpRightIcon size={15} aria-hidden="true" />
          </a>
        </div>
      </header>
      <nav aria-label="Plan view" className="flex gap-2 border-y border-border px-5 py-2 sm:px-8">
        <Link
          aria-current={showStory ? undefined : "page"}
          href={base + "#selected-plan"}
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
          href={base + "&view=story#selected-plan"}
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
            {(editorial ? editorial.chapters.map((chapter) => chapter[1]) : [plan.story]).map(
              (text) => (
                <p key={text} className="text-lg leading-relaxed text-zinc-700">
                  {text}
                </p>
              )
            )}
            <Link
              href={base + "#selected-plan"}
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

function catalogHref(query: Search, page: number) {
  const keep = new URLSearchParams();
  for (const key of ["q", "area", "theme", "time", "free", "indoors"] as const) {
    if (typeof query[key] === "string" && query[key]) keep.set(key, query[key]);
  }
  keep.set("page", String(page));
  return "/plans?" + keep + "#catalog";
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
  const filtering = ["q", "area", "theme", "time", "free", "indoors", "page"].some(
    (key) => query[key as keyof Search]
  );
  const active =
    residentPlans.find((plan) => plan.id === query.plan) ??
    (!filtering && !query.plan ? residentPlans[0] : undefined);
  const search = typeof query.q === "string" ? query.q.slice(0, 100).trim() : "";
  const matches = matchPlans(
    {
      area: typeof query.area === "string" ? query.area : "",
      minutes: Number(query.time) || 0,
      free: query.free === "on",
      indoors: query.indoors === "on",
    },
    search,
    typeof query.theme === "string" ? query.theme : "",
    true
  );
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  const page = Math.min(pages, Math.max(1, Math.floor(Number(query.page) || 1)));
  const visible = matches.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="page-shell py-9 lg:py-14">
      <Link
        href="/this-week"
        className="mb-3 inline-flex min-h-11 items-center font-semibold text-zellige hover:underline"
      >
        This week in Munich
      </Link>
      <h1 className="display-title">Plans for Munich</h1>
      <p className="mt-4 mb-7 text-lg text-zinc-600">
        {residentPlans.length} ready-made outings around Munich. Pick one to see the cost, starting
        point and stops.
      </p>
      <PlanAssistant areas={planAreas} selected={query.plan && active ? active.id : undefined} />
      {active && <PlanDetail plan={active} showStory={query.view === "story"} />}
      <section id="catalog" className="scroll-mt-24" aria-labelledby="catalog-heading">
        <h2 id="catalog-heading" className="display-section">
          Browse the plans
        </h2>
        <form action="/plans#catalog" className="my-4 flex flex-wrap items-end gap-3">
          <label className="grid gap-1 text-sm font-bold">
            Search
            <input
              name="q"
              maxLength={100}
              defaultValue={search}
              placeholder="Area, venue or activity"
              className="min-h-11 rounded-lg border border-border bg-white px-3"
            />
          </label>
          <label className="grid gap-1 text-sm font-bold">
            Area
            <select
              name="area"
              defaultValue={query.area}
              className="min-h-11 rounded-lg border border-border bg-white px-3"
            >
              <option value="">Any area</option>
              {planAreas.map((area) => (
                <option key={area}>{area}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-bold">
            Theme
            <select
              name="theme"
              defaultValue={query.theme}
              className="min-h-11 rounded-lg border border-border bg-white px-3"
            >
              <option value="">Any theme</option>
              {themes.map((theme) => (
                <option key={theme}>{theme}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-bold">
            Time
            <select
              name="time"
              defaultValue={query.time}
              className="min-h-11 rounded-lg border border-border bg-white px-3"
            >
              <option value="">Any duration</option>
              <option value="90">Up to 90 min</option>
              <option value="120">Up to 2 hr</option>
              <option value="180">Up to 3 hr</option>
            </select>
          </label>
          <label className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
            <input name="free" type="checkbox" defaultChecked={query.free === "on"} /> Free entry
          </label>
          <label className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
            <input name="indoors" type="checkbox" defaultChecked={query.indoors === "on"} /> Indoor
            option
          </label>
          <button
            className="min-h-11 rounded-lg bg-zellige px-4 font-bold text-white"
            type="submit"
          >
            Show plans
          </button>
        </form>
        <p className="mt-4 mb-2 text-sm font-semibold text-zinc-600">
          {matches.length} {matches.length === 1 ? "match" : "matches"}
          {pages > 1 ? " · Page " + page + " of " + pages : ""}
        </p>
        {matches.length === 0 && (
          <p>
            No plans match those filters.{" "}
            <Link className="font-semibold text-zellige underline" href="/plans#catalog">
              Reset filters
            </Link>
            .
          </p>
        )}
        <ul className="divide-y divide-border border-y border-border">
          {visible.map((plan) => (
            <li key={plan.id} className="flex flex-wrap items-center justify-between gap-2 py-4">
              <div>
                <p className="text-sm font-bold text-zellige">
                  {plan.area} · {plan.theme}
                </p>
                <h3 className="mt-1 text-xl font-bold tracking-tight">{plan.title}</h3>
                <p className="mt-1 text-sm text-zinc-600">
                  About {plan.minutes} min · {plan.cost} · {plan.weather}
                </p>
              </div>
              <Link
                href={planHref(plan.id)}
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
              >
                Open plan <ArrowRightIcon size={17} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <nav className="mt-4 flex gap-4" aria-label="Catalog pages">
          {page > 1 && (
            <Link
              className="inline-flex min-h-11 items-center font-semibold text-zellige hover:underline"
              href={catalogHref(query, page - 1)}
            >
              Previous page
            </Link>
          )}
          {page < pages && (
            <Link
              className="inline-flex min-h-11 items-center font-semibold text-zellige hover:underline"
              href={catalogHref(query, page + 1)}
            >
              Next page
            </Link>
          )}
        </nav>
      </section>
    </div>
  );
}
