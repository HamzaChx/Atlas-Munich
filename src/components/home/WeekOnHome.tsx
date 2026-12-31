import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CalendarBlankIcon,
  GraduationCapIcon,
  NewspaperIcon,
  TrainIcon,
} from "@phosphor-icons/react/dist/ssr";
import { edition } from "@/data/resident-edition";
import { Link } from "@/i18n/navigation";

const headlines = {
  news: { icon: NewspaperIcon, tone: "bg-[#e2ecfe] text-[#25498e]", label: "City news" },
  events: { icon: CalendarBlankIcon, tone: "bg-[#e1efdf] text-[#285b3f]", label: "Things to do" },
  students: { icon: GraduationCapIcon, tone: "bg-[#f3e7fb] text-[#663780]", label: "For students" },
};

export function WeekOnHome() {
  const { lead } = edition;
  return (
    <section aria-labelledby="home-week-heading" className="page-shell hidden lg:block">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-border pb-4">
        <div>
          <p className="mb-1 text-sm font-bold text-zinc-600">{edition.label}</p>
          <h2 id="home-week-heading" className="display-section">
            This week in Munich
          </h2>
        </div>
        <Link
          href="/this-week"
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
        >
          Read the edition <ArrowRightIcon size={18} aria-hidden="true" />
        </Link>
      </div>
      <div className="grid gap-7 lg:grid-cols-[1.14fr_1fr]">
        <article className="relative flex flex-col justify-center overflow-hidden rounded-2xl bg-[#19356b] p-6 text-white xl:p-8">
          <TrainIcon
            size={148}
            weight="thin"
            aria-hidden="true"
            className="pointer-events-none absolute -right-7 -bottom-6 rotate-[-12deg] text-white/15"
          />
          <p className="relative text-sm font-bold text-[#d3e4ff]">
            {lead.category} · {lead.timing}
          </p>
          <h3 className="relative mt-2 max-w-md text-3xl font-bold tracking-tight">
            <Link href={"/this-week#" + lead.id} className="hover:underline">
              {lead.title} <ArrowUpRightIcon size={19} aria-hidden="true" className="inline" />
            </Link>
          </h3>
          <p className="relative mt-3 max-w-md leading-relaxed text-[#e4edff]">{lead.summary}</p>
        </article>
        <ul className="divide-y divide-border border-y border-border">
          {edition.headlines.map(({ item, section }) => {
            const { icon: Icon, tone, label } = headlines[section];
            return (
              <li key={item.id}>
                <Link
                  href={"/this-week#" + item.id}
                  className="group grid grid-cols-[2.6rem_1fr_auto] items-center gap-3 py-4"
                >
                  <span className={"grid size-10 place-items-center rounded-xl " + tone}>
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold text-zellige">
                      {label} · {item.timing}
                    </span>
                    <span className="mt-1 block text-lg font-bold group-hover:text-zellige">
                      {item.title}
                    </span>
                  </span>
                  <ArrowUpRightIcon size={17} aria-hidden="true" className="text-zellige" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
