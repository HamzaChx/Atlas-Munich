import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import {
  LayoutChoices,
  stories,
  StoryImage,
  StoryPractical,
} from "@/components/resident/ResidentPlans";

export const metadata: Metadata = {
  title: "Plans for Munich",
  robots: { index: false, follow: false },
};

const layouts = [
  ["feature", "A · Magazine feature"],
  ["chapters", "B · Story chapters"],
  ["letters", "C · Neighborhood letters"],
] as const;

export default async function PlansPage({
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
  const mode = layout === "chapters" || layout === "letters" ? layout : "feature";

  return (
    <div className="page-shell py-9 lg:py-14">
      <Link
        href="/this-week"
        className="mb-3 inline-flex min-h-11 items-center font-semibold text-zellige hover:underline"
      >
        This week in Munich
      </Link>
      <h1 className="display-title">Plans for Munich</h1>
      <p className="mt-4 mb-6 text-lg text-zinc-600">
        A few ways to spend an afternoon in the city, with room to make it your own.
      </p>
      <LayoutChoices path="/plans" choices={layouts} current={mode} />
      {mode === "feature" && (
        <nav aria-label="Choose a story" className="mb-8 flex flex-wrap gap-3">
          {stories.map((story) => (
            <Link
              key={story.id}
              href={"#" + story.id}
              className="inline-flex min-h-11 items-center rounded-full border border-border px-4 font-semibold text-zellige hover:bg-zellige-soft"
            >
              {story.area}
            </Link>
          ))}
        </nav>
      )}
      <div className={mode === "letters" ? "space-y-8" : "space-y-14"}>
        {stories.map((story, index) => (
          <article
            id={story.id}
            key={story.id}
            className={
              "scroll-mt-24 " +
              (mode === "letters"
                ? "grid gap-6 rounded-2xl border border-border bg-white p-5 lg:grid-cols-[.8fr_1.2fr] lg:p-8"
                : "")
            }
          >
            {mode === "letters" && <StoryImage story={story} className="self-start" />}
            <div className={mode === "feature" ? "mx-auto max-w-[920px]" : ""}>
              <header
                className={
                  mode === "chapters" ? "mb-4 rounded-2xl bg-zellige-soft p-6 sm:p-8" : "mb-5"
                }
              >
                <p className="text-sm font-bold text-zellige">
                  {mode === "letters" ? "An afternoon in " : ""}
                  {story.area}
                </p>
                <h2
                  className={
                    "mt-2 font-semibold tracking-tight " +
                    (mode === "feature" && index === 0
                      ? "text-4xl sm:text-6xl"
                      : "text-3xl sm:text-4xl")
                  }
                >
                  {story.title}
                </h2>
                <p className="mt-3 max-w-2xl text-lg text-zinc-600">{story.deck}</p>
              </header>
              {mode === "feature" && <StoryImage story={story} />}
              <div
                className={
                  mode === "chapters"
                    ? "mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
                    : "mx-auto mt-6 max-w-[610px] space-y-4"
                }
              >
                {story.chapters.map(([title, text]) => (
                  <section
                    key={title}
                    className={
                      mode === "chapters" ? "rounded-2xl border border-border bg-white p-5" : ""
                    }
                  >
                    {mode === "chapters" && <h3 className="mb-2 text-xl font-bold">{title}</h3>}
                    <p className="text-lg leading-relaxed text-zinc-700">{text}</p>
                  </section>
                ))}
              </div>
              <div className={"mt-6 " + (mode === "feature" ? "mx-auto max-w-[610px]" : "")}>
                <StoryPractical story={story} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
