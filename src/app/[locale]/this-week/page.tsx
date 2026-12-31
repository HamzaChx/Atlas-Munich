import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { JoinPanel } from "@/components/community/JoinPanel";
import { edition, type EditionItem } from "@/data/resident-edition";

export const metadata: Metadata = {
  title: "This week in Munich",
  robots: { index: false, follow: false },
};

const sectionTones = {
  news: "bg-[#e2ecfe] text-[#25498e]",
  events: "bg-[#e1efdf] text-[#285b3f]",
  students: "bg-[#f3e7fb] text-[#663780]",
};

function NewsItem({ item, tone }: { item: EditionItem; tone: string }) {
  return (
    <article
      id={item.id}
      className="flex h-full scroll-mt-24 flex-col rounded-2xl border border-border bg-white p-5"
    >
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold">
        <span className={"rounded-full px-2.5 py-1 " + tone}>{item.category}</span>
        <span className="text-zinc-600">{item.timing}</span>
      </div>
      <h3 className="mt-3 text-xl font-bold tracking-tight">{item.title}</h3>
      <p className="mt-2 mb-3 max-w-prose text-zinc-600">{item.summary}</p>
      <a
        href={item.href}
        className="mt-auto inline-flex min-h-10 items-center gap-2 self-start font-semibold text-zellige hover:underline"
      >
        {item.source} <ArrowUpRightIcon size={16} aria-hidden="true" />
      </a>
    </article>
  );
}

export default async function ThisWeekPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

  return (
    <>
      <div className="page-shell py-9 lg:py-14">
        <p className="mb-3 text-sm font-bold text-zellige">{edition.label}</p>
        <h1 className="display-title">This week in Munich</h1>
        <nav aria-label="In this edition" className="mt-5 flex flex-wrap gap-2">
          {edition.sections.map(({ id, title }) => (
            <Link
              key={id}
              href={"/this-week#" + id}
              className={
                "inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-bold hover:underline " +
                sectionTones[id]
              }
            >
              {title} <ArrowDownIcon size={14} aria-hidden="true" />
            </Link>
          ))}
        </nav>

        {edition.sections.map(({ id, title, items }) => (
          <section key={id} id={id} className="mt-9 scroll-mt-24" aria-labelledby={id + "-heading"}>
            <h2 id={id + "-heading"} className="display-section mb-4">
              {title}
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {items.map((item) => (
                <NewsItem key={item.id} item={item} tone={sectionTones[id]} />
              ))}
            </div>
            {id === "events" && (
              <Link
                href="/plans"
                className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
              >
                Browse ready-made Munich plans <ArrowRightIcon size={17} aria-hidden="true" />
              </Link>
            )}
          </section>
        ))}
      </div>
      <div id="community" className="scroll-mt-24 pb-12">
        <JoinPanel />
      </div>
    </>
  );
}
