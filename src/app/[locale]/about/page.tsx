import { buttonVariants } from "@/components/ui/button";
import type { Metadata } from "next";
import { FounderPortrait, type Founder } from "@/components/about/FounderPortrait";
import { HelpModeSwitch } from "@/components/shared/HelpModeSwitch";
import { translatedMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL } from "@/lib/site-config";

import { getTranslations, setRequestLocale } from "next-intl/server";

interface PageProps {
  params: Promise<{ locale: string }>;
}

/* Was a static English object, so /fr/about and /de/about both advertised an
   English title and description to crawlers and link previews. */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return translatedMetadata(locale, "about", "/about");
}

const founders: Founder[] = [
  {
    name: "Hamza Chaouki",
    role: "hamza",
    photo: "/hamzafounder.webp",
    position: "49% 50%",
    website: "https://hamzachaouki.com/",
    linkedin: "https://www.linkedin.com/in/hamza-chaouki/",
  },
  {
    name: "Mohamed Nejjar",
    role: "mohamed",
    photo: "/mohamedfounder.webp",
    position: "50% 24%",
    zoom: 1.35,
    website: "https://mohamednejjar.com/",
    linkedin: "https://www.linkedin.com/in/mohamed-nejjar1/",
  },
];

export default async function AboutPage({ params }: PageProps) {
  // Required for static rendering: without it next-intl falls back to reading
  // the locale from headers, which opts this page back into rendering on demand.
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <div className="bg-ground">
      <div className="page-shell pb-12 pt-4 sm:py-10 lg:py-16">
        <HelpModeSwitch active="about" />
        <div className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-2">
          <div>
            <h1 className="display-title">{t("headline")}</h1>
            <div className="mt-4 max-w-[34rem] space-y-4 text-pretty text-base leading-relaxed text-zinc-700 sm:mt-5 sm:text-lg">
              <p>{t("story.p1")}</p>
              <p>{t("story.p2")}</p>
            </div>
            {/* The footer's "Contact" link lands here. */}
            <div id="contact" className="mt-6 flex scroll-mt-40 flex-wrap gap-2.5 sm:mt-8 sm:gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={buttonVariants({ className: "max-sm:min-h-12 max-sm:flex-1" })}
              >
                {t("contact")}
              </a>
              <a
                href="https://github.com/HamzaChx/Atlas-Munich"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "outline",
                  className: "max-sm:min-h-12 max-sm:flex-1",
                })}
              >
                {t("howToContribute")}
              </a>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5">
            {founders.map((founder) => (
              <li key={founder.name}>
                <FounderPortrait
                  {...founder}
                  role={t(`contributors.roles.${founder.role}`)}
                  websiteLabel={t("contributors.website")}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
