import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowDownIcon } from "@phosphor-icons/react/dist/ssr";
import { JoinPanel } from "@/components/community/JoinPanel";
import { ArrivalHero, Doors } from "@/components/home";
import { WeekOnHome } from "@/components/home/WeekOnHome";
import { alternatesFor } from "@/lib/urls";

function HomeTransition({ label, href }: { label: string; href: string }) {
  return (
    <div className="page-shell hidden items-center gap-4 py-2 lg:flex">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#8ba49b]" />
      <a
        href={href}
        className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[#bdcfc5] bg-ground px-4 text-sm font-bold text-zellige hover:underline"
      >
        {label}{" "}
        <ArrowDownIcon
          size={16}
          aria-hidden="true"
          className="motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
        />
      </a>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#8ba49b]" />
    </div>
  );
}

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
          <div className="hidden bg-gradient-to-b from-ground via-[#edf3e9] to-ground lg:block">
            <HomeTransition label="See what’s on this week" href="#home-week" />
            <WeekOnHome />
            <HomeTransition label="Find the community" href="#home-community" />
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
