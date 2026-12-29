import { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import { ContributorCard, type Contributor } from "@/components/about/ContributorCards";
import { PageHead } from "@/components/shared/PageHead";
import { pageMetadata } from "@/lib/metadata";

import { getTranslations, setRequestLocale } from "next-intl/server";

interface PageProps {
  params: Promise<{ locale: string }>;
}

/* Was a static English object, so /fr/about and /de/about both advertised an
   English title and description to crawlers and link previews. */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });

  return pageMetadata({
    locale,
    path: "/about",
    title: `${t("title")} ${t("titleHighlight")}`,
    description: t("subtitle"),
  });
}

const contributors: Contributor[] = [
  {
    name: "Hamza Chaouki",
    role: "hamza",
    photo: "/hamzafounder.webp",
    url: "https://hamzachaouki.com/",
    linkedin: "https://www.linkedin.com/in/hamza-chaouki/",
    focalY: 55,
    plate: "bg-tint-terra",
    acc: "text-acc-terra",
  },
  {
    name: "Mohamed Nejjar",
    role: "mohamed",
    photo: "/mohamedfounder.webp",
    url: "https://mohamednejjar.com/",
    linkedin: "https://www.linkedin.com/in/mohamed-nejjar1/",
    plate: "bg-tint-blue",
    acc: "text-acc-blue",
  },
];

export default async function AboutPage({ params }: PageProps) {
  // Required for static rendering: without it next-intl falls back to reading
  // the locale from headers, which opts this page back into rendering on demand.
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <div className="min-h-screen bg-ground">
      <PageHead title={t("headline")} subtitle={t("subtitle")} />

      {/* ========== WHO AND WHY ========== */}
      <div className="page-shell grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <section aria-label={t("contributors.title")}>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {contributors.map((contributor) => (
              <li key={contributor.name}>
                <ContributorCard
                  {...contributor}
                  role={t(`contributors.roles.${contributor.role}`)}
                  websiteLabel={t("contributors.website")}
                />
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="story">
          <h2 id="story" className="display-section text-zinc-900 dark:text-zinc-50">
            {t("story.title")}
          </h2>
          <div className="mt-6 max-w-[38rem] space-y-4 text-pretty text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            <p>{t("story.p1")}</p>
            <p>{t("story.p2")}</p>
          </div>
        </section>
      </div>

      {/* ========== CONTACT: the footer's "Contact" link lands here ========== */}
      <section id="contact" className="page-shell scroll-mt-28 pb-24 pt-20 sm:pb-32 sm:pt-28">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-tint-saffron p-7 sm:p-10 lg:flex-row lg:items-center">
          <h2 className="display-section text-zinc-900 dark:text-zinc-50">{t("getInTouch")}</h2>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:hamza.chaouki@tum.de"
              className="inline-flex min-h-12 items-center break-all rounded-full bg-acc-saffron px-6 font-semibold text-card outline-none transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-acc-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-tint-saffron"
            >
              hamza.chaouki@tum.de
            </a>
            <Link
              href="/community#contribute"
              className="inline-flex min-h-12 items-center rounded-full px-6 font-semibold text-acc-saffron outline-none ring-1 ring-inset ring-current/40 transition-colors hover:bg-card/50 focus-visible:ring-2"
            >
              {t("howToContribute")}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
