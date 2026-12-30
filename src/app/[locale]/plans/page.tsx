import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { OutingCards, OutingStops } from "@/components/resident/ResidentPlans";

export const metadata: Metadata = {
  title: "Plans for Munich",
  robots: { index: false, follow: false },
};

export default async function PlansPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

  return (
    <div className="page-shell py-10 lg:py-14">
      <Link
        href="/this-week"
        className="mb-4 inline-flex min-h-11 items-center font-semibold text-zellige hover:underline"
      >
        This week in Munich
      </Link>
      <h1 className="display-title">Plans for Munich</h1>
      <p className="mt-4 mb-8 text-lg text-zinc-600">
        Pick an afternoon. The stops are already in order.
      </p>
      <OutingCards onPlans />
      <OutingStops />
    </div>
  );
}
