import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { JoinPanel } from "@/components/community/JoinPanel";
import { LayoutChoices, stories } from "@/components/resident/ResidentPlans";
import { edition } from "@/data/resident-edition";

export const metadata: Metadata = {
  title: "This week in Munich",
  robots: { index: false, follow: false },
};

const layouts = [
  ["editorial", "A · Editorial edition"],
  ["briefing", "B · City briefing"],
  ["weekend", "C · Weekend front page"],
] as const;

type Item = (typeof edition.items)[number];

function NewsItem({ item, large = false }: { item: Item; large?: boolean }) {
  return (
    <article className={large ? "p-5 sm:p-7" : "p-5"}>
      <p className="text-sm font-bold text-zellige">{item.category}</p>
      <h2
        className={"mt-1 font-bold tracking-tight " + (large ? "text-3xl sm:text-4xl" : "text-xl")}
      >
        {item.title}
      </h2>
      <p className="mt-2 max-w-prose text-zinc-600">{item.summary}</p>
      <a
        href={item.href}
        className="mt-1 inline-flex min-h-10 items-center gap-2 font-semibold text-zellige hover:underline"
      >
        {item.source} <ArrowUpRightIcon size={16} aria-hidden="true" />
      </a>
    </article>
  );
}

function WeekendStories({ feature = false }: { feature?: boolean }) {
  return (
    <section
      aria-labelledby="weekend-plans"
      className={
        feature
          ? "mb-8 grid gap-4 rounded-2xl bg-zellige-soft p-6 lg:grid-cols-[1fr_1.1fr] lg:p-8"
          : "mt-10"
      }
    >
      <div>
        <h2 id="weekend-plans" className="display-section">
          The weekend
        </h2>
        {feature && (
          <p className="mt-3 max-w-md text-lg text-zinc-600">
            Take a book break in Sendling, leave time for the river, and finish over Moroccan
            dinner.
          </p>
        )}
      </div>
      <div className={feature ? "grid gap-3" : "mt-4 grid gap-3 lg:grid-cols-3"}>
        {stories.map((story) => (
          <Link
            key={story.id}
            href={"/plans#" + story.id}
            className="block rounded-xl border border-border bg-white p-4 hover:border-zellige"
          >
            <span className="text-sm font-bold text-zellige">{story.area}</span>
            <span className="mt-1 block text-lg font-bold">{story.title}</span>
            <span className="mt-1 block text-zinc-600">{story.deck}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default async function ThisWeekPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ layout?: string }>;
}) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);
  const { layout } = await searchParams;
  const mode = layout === "briefing" || layout === "weekend" ? layout : "editorial";
  const [lead, ...briefs] = edition.items;

  return (
    <>
      <div className="page-shell py-9 lg:py-14">
        <p className="mb-3 text-sm font-bold tracking-widest text-zellige uppercase">
          {edition.label}
        </p>
        <h1 className="display-title">This week in Munich</h1>
        <p className="mt-4 mb-6 text-lg text-zinc-600">
          What’s changing, what’s happening, and where to go.
        </p>
        <LayoutChoices path="/this-week" choices={layouts} current={mode} />
        {mode === "weekend" && <WeekendStories feature />}
        {mode === "editorial" ? (
          <section
            aria-label="Munich updates"
            className="grid items-start gap-4 lg:grid-cols-[1.15fr_1fr]"
          >
            <div className="overflow-hidden rounded-2xl border border-border bg-white">
              <figure>
                <Image
                  src="/resident-preview/monacensia.jpg"
                  alt="The exterior of the Hildebrandhaus in Munich"
                  width={1280}
                  height={853}
                  sizes="(min-width: 1024px) 45vw, 95vw"
                  className="aspect-[16/8] w-full object-cover"
                  preload
                />
                <figcaption className="bg-muted px-5 py-2 text-xs text-zinc-600">
                  <a
                    className="underline"
                    href="https://commons.wikimedia.org/wiki/File:Hildebrandhaus_der_Monacensia.jpg"
                  >
                    Fentriss, Wikimedia Commons
                  </a>{" "}
                  ·{" "}
                  <a
                    className="underline"
                    href="https://creativecommons.org/publicdomain/zero/1.0/"
                  >
                    CC0 1.0
                  </a>
                </figcaption>
              </figure>
              <NewsItem item={lead} large />
            </div>
            <div className="grid gap-3">
              {briefs.map((item) => (
                <div key={item.title} className="rounded-2xl border border-border bg-white">
                  <NewsItem item={item} />
                </div>
              ))}
            </div>
          </section>
        ) : mode === "briefing" ? (
          <section
            aria-label="Munich updates"
            className="grid items-start gap-5 lg:grid-cols-[1.6fr_.75fr]"
          >
            <div className="divide-y divide-border rounded-2xl border border-border bg-white">
              {edition.items.map((item) => (
                <NewsItem key={item.title} item={item} />
              ))}
            </div>
            <aside className="rounded-2xl bg-zellige-soft p-6">
              <h2 className="text-2xl font-bold">Planning ahead?</h2>
              <p className="mt-2 text-zinc-600">
                Check the operator for live service, or pick an outing you can do at your own pace.
              </p>
              <a
                className="mt-3 block font-semibold text-zellige hover:underline"
                href={briefs[0].href}
              >
                MVG service notices
              </a>
              <Link className="mt-3 block font-semibold text-zellige hover:underline" href="/plans">
                Read the outing stories
              </Link>
            </aside>
          </section>
        ) : (
          <section aria-label="Munich updates">
            <h2 className="display-section mb-4">Around Munich</h2>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {edition.items.map((item) => (
                <div key={item.title} className="rounded-xl border border-border bg-white">
                  <NewsItem item={item} />
                </div>
              ))}
            </div>
          </section>
        )}
        {mode !== "weekend" && <WeekendStories />}
      </div>
      <div id="community" className="scroll-mt-24 pb-12">
        <JoinPanel />
      </div>
    </>
  );
}
