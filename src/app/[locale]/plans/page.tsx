import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { stories, StoryImage, StoryPractical } from "@/components/resident/ResidentPlans";
import { TreasureTrail } from "@/components/resident/TreasureTrail";

export const metadata: Metadata = {
  title: "Plans for Munich",
  robots: { index: false, follow: false },
};

export default async function PlansPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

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
      <div className="space-y-14">
        {stories.map((story, index) => (
          <article id={story.id} key={story.id} className="mx-auto max-w-[920px] scroll-mt-24">
            <header className="mb-5">
              <p className="text-sm font-bold text-zellige">{story.area}</p>
              <h2
                className={
                  "mt-2 font-semibold tracking-tight " +
                  (index === 0 ? "text-4xl sm:text-6xl" : "text-3xl sm:text-4xl")
                }
              >
                {story.title}
              </h2>
              <p className="mt-3 max-w-2xl text-lg text-zinc-600">{story.deck}</p>
            </header>
            <StoryImage story={story} />
            <TreasureTrail
              id={story.id}
              stops={story.landmarks.map((landmark, stopIndex) => {
                const [title, text] = story.chapters[stopIndex];
                return { ...landmark, title, text, href: story.sources[stopIndex][1] };
              })}
            />
            <div className="mx-auto mt-6 max-w-[645px]">
              <StoryPractical story={story} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
