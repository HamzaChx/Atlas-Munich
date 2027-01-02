import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  CalendarBlankIcon,
  GraduationCapIcon,
  NewspaperIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { JoinPanel } from "@/components/community/JoinPanel";
import { EditionRoute } from "@/components/resident/EditionRoute";
import { EditionStories } from "@/components/resident/EditionStories";
import { edition } from "@/data/resident-edition";

export const metadata: Metadata = {
  title: "This week in Munich",
  robots: { index: false, follow: false },
};

const chapters = {
  news: {
    icon: NewspaperIcon,
    tone: "border-[#2256a0] text-[#2256a0]",
    tint: "bg-[#e7effb]",
    image: "/illustrations/map.webp",
  },
  events: {
    icon: CalendarBlankIcon,
    tone: "border-[#1c6956] text-[#1c6956]",
    tint: "bg-[#eaf0dc]",
    image: "/illustrations/balcony.webp",
  },
  students: {
    icon: GraduationCapIcon,
    tone: "border-[#77488c] text-[#77488c]",
    tint: "bg-[#f0e7f6]",
    image: "/illustrations/study.webp",
  },
};

const stops = edition.sections.map(({ id, title }) => ({ id, title, tone: chapters[id].tone }));

export default async function ThisWeekPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

  return (
    <>
      <div className="page-shell py-9 lg:py-14">
        <div className="mx-auto max-w-5xl">
          <header
            id="edition-start"
            className="relative isolate scroll-mt-24 overflow-hidden rounded-t-2xl bg-[#122a51] px-5 py-7 text-white sm:px-10 sm:py-12"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-36 -bottom-36 -z-10 hidden size-[29rem] rounded-full border-[22px] border-[#3762a0] sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -bottom-44 -z-10 hidden size-[24rem] rounded-full border-[14px] border-[#65ab99] sm:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-5 -bottom-48 -z-10 hidden size-[20rem] rounded-full border-[8px] border-[#c0a3d4] sm:block"
            />
            <p className="mb-3 text-sm font-bold text-[#c5dcff]">{edition.label}</p>
            <h1 className="max-w-xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              This week in Munich
            </h1>
          </header>
          <EditionRoute stops={stops} />

          <div className="relative mt-8 before:absolute before:inset-y-5 before:left-[15px] before:w-0.5 before:bg-[#b0bdcd] sm:mt-10 sm:before:left-[21px]">
            {edition.sections.map(({ id, title, items }, index) => {
              const { icon: Icon, tone, tint, image } = chapters[id];
              const next = stops[index + 1];
              return (
                <section
                  key={id}
                  id={id}
                  className="relative scroll-mt-44 pb-8 pl-11 sm:pb-11 sm:pl-16"
                  aria-labelledby={id + "-heading"}
                >
                  <span
                    aria-hidden="true"
                    className={
                      "absolute top-0 left-0 grid size-8 place-items-center rounded-full border-2 sm:size-11 " +
                      tone +
                      " " +
                      tint
                    }
                  >
                    <Icon size={19} weight="bold" />
                  </span>
                  <h2
                    id={id + "-heading"}
                    className="mb-3 pt-0.5 text-2xl font-bold tracking-tight sm:mb-4 sm:pt-1 sm:text-3xl"
                  >
                    {title}
                  </h2>
                  <EditionStories
                    items={items}
                    tint={tint}
                    image={image}
                    reverse={id === "events"}
                  />
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
                    {id === "events" && (
                      <Link
                        href="/plans"
                        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-zellige hover:underline"
                      >
                        Browse ready-made Munich plans{" "}
                        <ArrowRightIcon size={16} aria-hidden="true" />
                      </Link>
                    )}
                    {next ? (
                      <a
                        href={"#" + next.id}
                        className="ml-auto inline-flex min-h-11 items-center gap-2 text-sm font-bold text-zellige hover:underline"
                      >
                        Next stop · {next.title} <ArrowDownIcon size={16} aria-hidden="true" />
                      </a>
                    ) : (
                      <a
                        href="#edition-start"
                        className="ml-auto inline-flex min-h-11 items-center gap-2 text-sm font-bold text-zellige hover:underline"
                      >
                        Back to the start <ArrowUpIcon size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>
      <div id="community" className="scroll-mt-24 pb-12">
        <JoinPanel />
      </div>
    </>
  );
}
