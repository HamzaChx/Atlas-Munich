import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { HeroStage } from "./HeroStage";

export async function ArrivalHero() {
  const t = await getTranslations("home");

  const quickAccess = [
    {
      label: t("quick.ask"),
      href: "/chat",
      primary: true,
    },
    {
      label: t("quick.map"),
      href: "/map",
      primary: false,
    },
    {
      label: t("quick.career"),
      // Straight to the work guide inside Lifestyle; the explorer reads the hash.
      href: "/guides#find-werkstudent-job",
      primary: false,
    },
  ];

  return (
    /* -mt cancels the global `main` padding so the film reaches up behind the
       transparent header and fills the viewport edge to edge. */
    <section className="relative -mt-(--header-h)">
      <HeroStage
        caption={
          <>
            <span lang="de">Servus</span>
            <span className="mx-2 opacity-50" aria-hidden="true">
              ·
            </span>
            <span lang="ar" dir="rtl">
              مرحبا
            </span>
          </>
        }
        playLabel={t("heroVideo.play")}
        pauseLabel={t("heroVideo.pause")}
      >
        {/* The title is the greeting, set as large as the room allows; the
            promise sits under it at reading size. One colour: the size does
            the work. */}
        <h1 className="rise rise-1 font-display text-hero-cream">
          <span className="display-wide block text-balance text-[clamp(3.25rem,7.6vw,8.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em]">
            {t("heroTitle")}
          </span>{" "}
          <span className="mt-4 block text-balance text-[clamp(1.5rem,2.8vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.025em] sm:mt-5">
            {t("heroTitleHighlight")}
          </span>
        </h1>

        <p className="rise rise-2 mt-5 max-w-[34rem] text-pretty text-base leading-relaxed text-hero-cream sm:text-lg sm:leading-relaxed">
          {t("heroSubtitle")}
        </p>

        <nav
          aria-label={t("quick.badge")}
          className="rise rise-3 mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center"
        >
          {quickAccess.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex min-h-13 items-center justify-center rounded-full px-7 py-3 text-center font-semibold outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-hero-gold focus-visible:ring-offset-2 focus-visible:ring-offset-hero-ink",
                item.primary
                  ? "col-span-2 bg-hero-cream text-hero-ink hover:bg-hero-gold"
                  : "bg-hero-cream/12 px-4 text-hero-cream ring-1 ring-inset ring-hero-cream/35 hover:bg-hero-cream/22 sm:px-7"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </HeroStage>
    </section>
  );
}
