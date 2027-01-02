import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { JoinPanel } from "@/components/community/JoinPanel";
import { EditionStories } from "@/components/resident/EditionStories";
import { edition } from "@/data/resident-edition";
import { Link } from "@/i18n/navigation";

export const metadata: Metadata = {
  title: "This week in Munich",
  robots: { index: false, follow: false },
};

export default async function ThisWeekPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

  return (
    <>
      <div className="page-shell py-8 lg:py-12">
        <header className="mb-5">
          <p className="mb-1 text-sm font-bold text-zellige">{edition.label}</p>
          <h1 className="display-title">This week in Munich</h1>
        </header>
        <EditionStories />
        <Link
          href="/plans#catalog"
          className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-zellige hover:underline"
        >
          Browse ready-made outings <ArrowRightIcon size={16} aria-hidden="true" />
        </Link>
      </div>
      <div id="community" className="scroll-mt-24 pb-12">
        <JoinPanel />
      </div>
    </>
  );
}
