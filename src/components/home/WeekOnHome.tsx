import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { edition } from "@/data/resident-edition";
import { Link } from "@/i18n/navigation";

const sectionTitles = Object.fromEntries(edition.sections.map(({ id, title }) => [id, title]));

export function WeekOnHome() {
  const { lead } = edition;
  return (
    <section aria-labelledby="home-week-heading" className="page-shell hidden lg:block">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-foreground/30 pb-4">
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
      <div className="grid grid-cols-[1.1fr_1fr] border-b border-border py-5">
        <article className="pr-8 pt-2">
          <p className="text-sm font-bold text-zellige">
            {lead.category} · {lead.timing}
          </p>
          <h3 className="mt-2 max-w-lg text-balance text-3xl font-bold tracking-tight xl:text-4xl">
            <Link href={"/this-week#" + lead.id} className="hover:text-zellige hover:underline">
              {lead.title}
            </Link>
          </h3>
          <p className="mt-3 max-w-prose leading-relaxed text-zinc-700">{lead.summary}</p>
        </article>
        <ul className="divide-y divide-border border-l border-border pl-7">
          {edition.headlines.map(({ item, section }) => (
            <li key={item.id}>
              <Link
                href={"/this-week#" + item.id}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3"
              >
                <span>
                  <span className="block text-xs font-bold text-zellige">
                    {sectionTitles[section]} · {item.timing}
                  </span>
                  <span className="mt-1 block text-lg font-bold group-hover:text-zellige">
                    {item.title}
                  </span>
                </span>
                <ArrowRightIcon size={17} aria-hidden="true" className="text-zellige" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
