import {
  ArrowRightIcon,
  ClockIcon,
  CloudRainIcon,
  FilmSlateIcon,
  MapPinIcon,
  PaletteIcon,
  SlidersHorizontalIcon,
  TicketIcon,
  TrainIcon,
  TreeIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { planDuration, themes, type ResidentPlan } from "@/data/resident-plans";

const moods = {
  Culture: { icon: PaletteIcon, tone: "bg-[#f3e7fb] text-[#663780]" },
  Outdoors: { icon: TreeIcon, tone: "bg-[#e1efdf] text-[#285b3f]" },
  "Food & film": { icon: FilmSlateIcon, tone: "bg-[#faeecf] text-[#725016]" },
  Family: { icon: UsersThreeIcon, tone: "bg-[#e2ecfe] text-[#25498e]" },
  "Free entry": { icon: TicketIcon, tone: "bg-[#e1efdf] text-[#285b3f]" },
};

export type CatalogQuery = {
  area?: string;
  theme?: string;
  q?: string;
  page?: string;
  time?: string;
  free?: string;
  indoors?: string;
  nearby?: string;
  group?: string;
  browse?: string;
};
const quickPicks = [
  ["Indoor", "indoors", "on", CloudRainIcon],
  ["Free entry", "free", "on", TicketIcon],
  ["Up to 90 min", "time", "90", ClockIcon],
] as const;

function PlanQuickFilters({ query }: { query: CatalogQuery }) {
  return (
    <nav aria-label="Quick filters" className="mt-3 flex flex-wrap gap-1.5">
      {quickPicks.map(([label, key, value, Icon]) => {
        const enabled = query[key] === value;
        return (
          <Link
            key={label}
            href={catalogHref({ ...query, browse: "all", [key]: enabled ? undefined : value }, 1)}
            aria-current={enabled ? "page" : undefined}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border px-3 text-sm font-semibold text-zellige hover:border-current aria-[current=page]:border-current aria-[current=page]:bg-zellige-soft"
          >
            <Icon size={16} aria-hidden="true" /> {label}
          </Link>
        );
      })}
    </nav>
  );
}

export function filterParams(query: CatalogQuery) {
  const search = new URLSearchParams();
  for (const key of [
    "q",
    "area",
    "theme",
    "time",
    "free",
    "indoors",
    "nearby",
    "group",
    "browse",
  ] as const) {
    if (typeof query[key] === "string" && query[key]) search.set(key, query[key]);
  }
  return search;
}

function browseParams(query: CatalogQuery, page: number) {
  const search = filterParams(query);
  if (page > 1) search.set("page", String(page));
  return search;
}

export function catalogHref(query: CatalogQuery, page: number) {
  const search = browseParams(query, page).toString();
  return "/plans" + (search ? "?" + search : "") + "#plan-results";
}

export function catalogPlanHref(query: CatalogQuery, page: number, id: string, story = false) {
  const search = browseParams(query, page);
  search.set("plan", id);
  if (story) search.set("view", "story");
  return "/plans?" + search + "#selected-plan";
}

export function PlanCatalog({
  query,
  search,
  count,
  page,
  pages,
  visible,
  title,
  showResults,
  areas,
}: {
  query: CatalogQuery;
  search: string;
  count: number;
  page: number;
  pages: number;
  visible: ResidentPlan[];
  title: string;
  showResults: boolean;
  areas: string[];
}) {
  const filters = [query.q, query.area, query.theme, query.time, query.free, query.indoors].filter(
    Boolean
  ).length;
  return (
    <section
      id="plan-results"
      className="scroll-mt-24"
      aria-labelledby={showResults ? "catalog-heading" : undefined}
    >
      {showResults && (
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-3">
          <h2 id="catalog-heading" className="display-section">
            {title}
          </h2>
          <p className="text-sm font-semibold text-zinc-600">
            {count} {count === 1 ? "match" : "matches"}
            {pages > 1 ? " · Page " + page + " of " + pages : ""}
          </p>
          <a href="#catalog" className="text-sm font-bold text-zellige hover:underline">
            Back to map
          </a>
        </div>
      )}
      {showResults && <PlanQuickFilters query={query} />}
      <details className="my-4 rounded-xl border border-border bg-white px-4">
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 font-semibold text-zellige hover:underline">
          <SlidersHorizontalIcon size={19} aria-hidden="true" /> Search and more filters{" "}
          {filters > 0 && (
            <span className="rounded-full bg-zellige-soft px-2 py-0.5 text-xs">
              {filters} applied
            </span>
          )}
        </summary>
        <form
          action="/plans#plan-results"
          className="flex flex-wrap items-end gap-3 border-t border-border py-3"
        >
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
              {areas.map((area) => (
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
            Outing time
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
          {query.nearby && <input type="hidden" name="nearby" value={query.nearby} />}
          {query.group && <input type="hidden" name="group" value={query.group} />}
          <input type="hidden" name="browse" value="all" />
          <button
            type="submit"
            className="min-h-11 rounded-lg bg-zellige px-4 font-bold text-white"
          >
            Show plans
          </button>
          {filters > 0 && (
            <Link
              href={catalogHref({ nearby: query.nearby, group: query.group, browse: "all" }, 1)}
              className="inline-flex min-h-11 items-center font-semibold text-zellige hover:underline"
            >
              Clear filters
            </Link>
          )}
        </form>
      </details>
      {showResults && count === 0 && (
        <p>
          No plans match those filters.{" "}
          <Link
            className="font-semibold text-zellige underline"
            href={catalogHref({ nearby: query.nearby, group: query.group, browse: "all" }, 1)}
          >
            Reset filters
          </Link>
          .
        </p>
      )}
      {showResults && (
        <ul className="grid gap-3 md:grid-cols-2">
          {visible.map((plan) => {
            const { icon: Icon, tone } = moods[plan.theme];
            return (
              <li key={plan.id} className="h-full">
                <Link
                  href={catalogPlanHref(query, page, plan.id)}
                  className="group grid h-full grid-cols-[2.4rem_1fr_auto] items-start gap-3 rounded-xl border border-border bg-white p-4 hover:border-zellige"
                >
                  <span className={"grid size-9 place-items-center rounded-lg " + tone}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="text-xs font-bold tracking-wide text-zellige uppercase">
                      {plan.theme}
                    </span>
                    <span className="mt-1 block text-lg font-bold leading-tight tracking-tight group-hover:text-zellige">
                      {plan.title}
                    </span>
                    <span className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm text-zinc-600">
                      <span className="inline-flex items-center gap-1">
                        <MapPinIcon size={14} aria-hidden="true" />
                        {plan.area}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <ClockIcon size={14} aria-hidden="true" />
                        {planDuration(plan.minutes)}
                        {plan.travel && " on site"}
                      </span>
                      <span>{plan.cost}</span>
                      {plan.weather === "Works indoors" && (
                        <span className="inline-flex items-center gap-1">
                          <CloudRainIcon size={14} aria-hidden="true" />
                          Indoor option
                        </span>
                      )}
                    </span>
                    {plan.travel && (
                      <span className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-zellige">
                        <TrainIcon size={16} aria-hidden="true" />
                        About {planDuration(plan.travel.railMinutes)} by train each way
                        {plan.travel.bus ? ", plus bus" : ""} · {plan.travel.service}
                      </span>
                    )}
                    <span className="mt-2 hidden text-sm leading-relaxed text-zinc-700 md:block">
                      {plan.stops.map((stop, index) => (
                        <span key={stop.id}>
                          {index > 0 && <span className="px-1 text-zinc-500"> → </span>}
                          {stop.name}
                          {stop.optional && <span className="text-zinc-600"> (optional)</span>}
                        </span>
                      ))}
                    </span>
                  </span>
                  <ArrowRightIcon size={18} aria-hidden="true" className="mt-2 text-zellige" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      {showResults && pages > 1 && (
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
      )}
    </section>
  );
}
