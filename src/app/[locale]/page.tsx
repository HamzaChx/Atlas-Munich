import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { JoinPanel } from "@/components/community/JoinPanel";
import { ArrivalHero, Doors } from "@/components/home";
import { WeekOnHome } from "@/components/home/WeekOnHome";
import { alternatesFor } from "@/lib/urls";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  // The layout already supplies the title; the canonical has to come from the
  // page, or every page without its own would claim to be the homepage.
  return { alternates: alternatesFor(locale, "/") };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  // Required for static rendering: without it next-intl falls back to reading
  // the locale from headers, which opts this page back into rendering on demand.
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen bg-ground">
      <ArrivalHero residentDesktop={locale === "en"} />
      {locale === "en" ? (
        <>
          <div className="lg:hidden">
            <Doors />
          </div>
          <div className="hidden bg-gradient-to-b from-ground via-[#edf3e9] to-ground lg:block lg:py-8">
            <WeekOnHome />
          </div>
        </>
      ) : (
        <Doors />
      )}
      <div id="home-community" className="scroll-mt-24 py-12 sm:py-16">
        <JoinPanel />
      </div>
    </div>
  );
}
