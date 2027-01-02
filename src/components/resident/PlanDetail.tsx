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
import { planDuration, type ResidentPlan } from "@/data/resident-plans";
import { planMapHref, type PlanMapSelection } from "@/data/resident-plan-map";
import { stories, StoryImage } from "./ResidentPlans";

function directions(name: string) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name);
}

export function PlanDetail({
  plan,
  showStory,
  selection,
  onView,
}: {
  plan: ResidentPlan;
  showStory: boolean;
  selection?: PlanMapSelection;
  onView?: (story: boolean) => void;
}) {
  const editorial = stories.find((story) => story.id === plan.id);
  const start = plan.stops[0];
  const optional = plan.stops.find((stop) => stop.optional);
  const quickHref = selection && planMapHref({ ...selection, plan: plan.id });
  const travel = plan.travel;
  const facts = [
    [plan.travel ? "Time on site" : "Duration", "About " + planDuration(plan.minutes), ClockIcon],
    ["Cost", plan.id === "sunday-art" ? "€1 on Sunday" : plan.cost, CalendarBlankIcon],
    ["Start here", start.name, MapPinIcon],
  ] as const;

  const travelInfo = travel && (
    <>
      <p className="mt-1">
        Take the {travel.service} from München Hbf to {travel.arrival}. About{" "}
        {planDuration(travel.railMinutes)} by train each way. {travel.onward}
      </p>
      <p className="mt-1 text-zinc-700">
        Travel time and fares are separate from the outing estimates.
      </p>
      <a
        href={travel.href}
        className="mt-1 inline-flex min-h-9 items-center gap-1 font-semibold text-zellige hover:underline"
      >
        Check trains and connections <ArrowUpRightIcon size={15} aria-hidden="true" />
      </a>
    </>
  );
  return (
    <article
      id={selection ? "selected-plan" : undefined}
      className={
        selection ? "mb-12 scroll-mt-24 rounded-2xl border border-border bg-white" : "bg-white"
      }
    >
      <header className="p-5 sm:p-8">
        {selection && (
          <Link
            href={planMapHref(selection)}
            className="mb-3 inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-zellige hover:underline"
          >
            <ArrowLeftIcon size={16} aria-hidden="true" /> Back to the map
          </Link>
        )}
        <p className="text-sm font-bold text-zellige">
          {plan.area} · {plan.theme}
        </p>
        <h2
          id={selection ? plan.id : "guide-dialog-title"}
          className="mt-1 scroll-mt-24 text-balance text-3xl font-semibold tracking-tight sm:text-5xl"
        >
          {plan.title}
        </h2>
        <dl className={"mt-5 grid gap-3 sm:grid-cols-3 " + (selection ? "" : "grid-cols-2")}>
          {facts.map(([label, value, Icon]) => (
            <div
              key={label}
              className={
                "border-t border-border pt-3 " +
                (!selection && label === "Start here" ? "col-span-2 sm:col-span-1" : "")
              }
            >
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
        {travel &&
          (selection ? (
            <div className="mt-4 rounded-xl bg-zellige-soft p-4 text-sm">
              <p className="flex items-center gap-2 font-bold text-zellige">
                <TrainIcon size={18} aria-hidden="true" /> Getting there from Munich
              </p>
              {travelInfo}
            </div>
          ) : (
            <details className="mt-4 rounded-xl bg-zellige-soft px-4 text-sm">
              <summary className="min-h-11 cursor-pointer py-3 font-bold text-zellige">
                About {travel.railMinutes} min by rail from Munich
              </summary>
              <div className="pb-3">{travelInfo}</div>
            </details>
          ))}
      </header>
      <nav aria-label="Plan view" className="flex gap-2 border-y border-border px-5 py-2 sm:px-8">
        {([false, true] as const).map((story) => {
          const label = story ? "Story" : "Quick plan";
          const active = showStory === story;
          const className =
            "inline-flex min-h-11 items-center rounded-lg px-4 font-bold " +
            (active ? "bg-zellige text-white" : "text-zellige");
          return selection ? (
            <Link
              key={label}
              aria-current={active ? "page" : undefined}
              href={planMapHref({ ...selection, plan: plan.id, story })}
              scroll={false}
              className={className}
            >
              {label}
            </Link>
          ) : (
            <button
              type="button"
              key={label}
              aria-pressed={active}
              onClick={() => onView?.(story)}
              className={className}
            >
              {label}
            </button>
          );
        })}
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
            {quickHref ? (
              <Link
                href={quickHref}
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
              >
                See the stops and sources <ArrowRightIcon size={17} aria-hidden="true" />
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => onView?.(false)}
                className="inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
              >
                See the stops and sources <ArrowRightIcon size={17} aria-hidden="true" />
              </button>
            )}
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
