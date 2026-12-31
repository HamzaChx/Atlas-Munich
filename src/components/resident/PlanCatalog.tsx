import {
  ArrowRightIcon,
  ClockIcon,
  CloudRainIcon,
  CompassIcon,
  FilmSlateIcon,
  MapPinIcon,
  PaletteIcon,
  SlidersHorizontalIcon,
  TicketIcon,
  TreeIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { planAreas, planHref, themes, type ResidentPlan } from "@/data/resident-plans";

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
};
const quickPicks = [
  ["All plans", "", CompassIcon, "bg-[#ecebe4] text-[#475163]"],
  ["Indoor", "indoors=on", CloudRainIcon, "bg-[#e2ecfe] text-[#25498e]"],
  ["Free entry", "free=on", TicketIcon, "bg-[#e1efdf] text-[#285b3f]"],
  ["Up to 90 min", "time=90", ClockIcon, "bg-[#faeecf] text-[#725016]"],
  ["Food & film", "theme=Food+%26+film", FilmSlateIcon, "bg-[#f3e7fb] text-[#663780]"],
] as const;

export function PlanQuickFilters({ query }: { query: CatalogQuery }) {
  const values = filterParams(query).toString();
  return (
    <nav aria-label="Quick filters" className="mb-9 flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-bold text-zinc-700">Quick filters</span>
      {quickPicks.map(([label, search, Icon, tone]) => (
        <Link
          key={label}
          href={"/plans" + (search ? "?" + search : "") + "#catalog"}
          aria-current={values === search ? "page" : undefined}
          className={
            "inline-flex min-h-10 items-center gap-1.5 rounded-full border border-transparent px-3 text-sm font-bold hover:border-current aria-[current=page]:border-current " +
            tone
          }
        >
          <Icon size={17} aria-hidden="true" />
          {label}
        </Link>
      ))}
    </nav>
  );
}

function filterParams(query: CatalogQuery) {
  const search = new URLSearchParams();
  for (const key of ["q", "area", "theme", "time", "free", "indoors"] as const) {
    if (typeof query[key] === "string" && query[key]) search.set(key, query[key]);
  }
  return search;
}

function catalogHref(query: CatalogQuery, page: number) {
  const search = filterParams(query);
  search.set("page", String(page));
  return "/plans?" + search + "#catalog";
}

export function PlanCatalog({
  query,
  search,
  count,
  page,
  pages,
  visible,
}: {
  query: CatalogQuery;
  search: string;
  count: number;
  page: number;
  pages: number;
  visible: ResidentPlan[];
}) {
  const filters = filterParams(query).size;
  return (
    <section id="catalog" className="scroll-mt-24" aria-labelledby="catalog-heading">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-3">
        <h2 id="catalog-heading" className="display-section">
          Browse the plans
        </h2>
        <p className="text-sm font-semibold text-zinc-600">
          {count} {count === 1 ? "match" : "matches"}
          {pages > 1 ? " · Page " + page + " of " + pages : ""}
        </p>
      </div>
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
          action="/plans#catalog"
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
            type="submit"
            className="min-h-11 rounded-lg bg-zellige px-4 font-bold text-white"
          >
            Show plans
          </button>
          {filters > 0 && (
            <Link
              href="/plans#catalog"
              className="inline-flex min-h-11 items-center font-semibold text-zellige hover:underline"
            >
              Clear filters
            </Link>
          )}
        </form>
      </details>
      {count === 0 && (
        <p>
          No plans match those filters.{" "}
          <Link className="font-semibold text-zellige underline" href="/plans#catalog">
            Reset filters
          </Link>
          .
        </p>
      )}
      <ul className="grid gap-3 md:grid-cols-2">
        {visible.map((plan) => {
          const { icon: Icon, tone } = moods[plan.theme];
          return (
            <li key={plan.id} className="h-full">
              <Link
                href={planHref(plan.id)}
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
                      {plan.minutes} min
                    </span>
                    <span>{plan.cost}</span>
                    {plan.weather === "Works indoors" && (
                      <span className="inline-flex items-center gap-1">
                        <CloudRainIcon size={14} aria-hidden="true" />
                        Indoor option
                      </span>
                    )}
                  </span>
                </span>
                <ArrowRightIcon size={18} aria-hidden="true" className="mt-2 text-zellige" />
              </Link>
            </li>
          );
        })}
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
  );
}
