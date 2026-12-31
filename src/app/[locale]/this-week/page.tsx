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

function NewsItem({ item, lead }: { item: EditionItem; lead: boolean }) {
  return (
    <article
      id={item.id}
      className="grid scroll-mt-24 gap-y-3 py-5 sm:grid-cols-[minmax(0,1fr)_12rem] sm:gap-x-6 sm:py-7"
    >
      <div>
        <p className="text-sm font-bold text-zellige">{item.category}</p>
        <h3
          className={
            "mt-1 text-balance font-bold tracking-tight " +
            (lead ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl")
          }
        >
          {item.title}
        </h3>
        <p className="mt-2 max-w-prose leading-relaxed text-zinc-700">{item.summary}</p>
      </div>
      <div className="flex flex-col items-start gap-1 text-sm sm:border-l sm:border-border sm:pl-4">
        <p className="font-bold">{item.timing}</p>
        <a
          href={item.href}
          className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-zellige hover:underline"
        >
          {item.source} <ArrowUpRightIcon size={15} className="shrink-0" aria-hidden="true" />
        </a>
      </div>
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
        <nav
          aria-label="In this edition"
          className="mt-6 flex flex-wrap gap-x-6 border-y border-border"
        >
          {edition.sections.map(({ id, title }) => (
            <Link
              key={id}
              href={"/this-week#" + id}
              className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-zellige hover:underline"
            >
              {title} <ArrowDownIcon size={14} aria-hidden="true" />
            </Link>
          ))}
        </nav>

        {edition.sections.map(({ id, title, items }) => (
          <section
            key={id}
            id={id}
            className="mt-9 grid scroll-mt-24 gap-3 lg:grid-cols-[10rem_minmax(0,1fr)] lg:gap-8 xl:grid-cols-[12rem_minmax(0,1fr)]"
            aria-labelledby={id + "-heading"}
          >
            <h2
              id={id + "-heading"}
              className="text-2xl font-bold tracking-tight lg:pt-4 lg:text-3xl"
            >
              {title}
            </h2>
            <div>
              <div className="divide-y divide-border border-y border-border">
                {items.map((item) => (
                  <NewsItem key={item.id} item={item} lead={item.id === edition.lead.id} />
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
            </div>
          </section>
        ))}
      </div>
      <div id="community" className="scroll-mt-24 pb-12">
        <JoinPanel />
      </div>
    </>
  );
}
