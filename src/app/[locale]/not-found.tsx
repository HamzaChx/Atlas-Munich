import { Link } from "@/i18n/navigation";
import { getLocale, getTranslations } from "next-intl/server";
import { GuideCard, SearchBar } from "@/components/shared";
import { TroubleField, troubleLink } from "@/components/shared/TroubleField";
import { getFeaturedGuides } from "@/data/guides";
import { localizeGuides } from "@/data/guides-i18n";
import { neededPapers } from "@/lib/guide-text";

export default async function NotFound() {
  const locale = await getLocale();
  const t = await getTranslations("errors");
  const guides = await localizeGuides(getFeaturedGuides().slice(0, 3), locale);

  return (
    <div className="min-h-screen bg-ground">
      <TroubleField title={t("notFoundTitle")} description={t("notFoundDescription")}>
        <SearchBar
          className="w-full max-w-lg"
          placeholder={t("notFoundSearchPlaceholder")}
          showButton={false}
        />
        <Link href="/" className={`mt-4 ${troubleLink}`}>
          {t("backHome")}
        </Link>
      </TroubleField>

      {guides.length > 0 && (
        <section className="page-shell pb-16 pt-6 sm:pt-10">
          <h2 className="display-section text-zinc-900">{t("notFoundPopularGuides")}</h2>
          <div className="mt-8 grid gap-3 sm:gap-4 md:grid-cols-3">
            {guides.map((guide) => (
              <GuideCard
                key={guide.slug}
                guide={guide}
                fact={guide.dossier?.facts[0]}
                needed={neededPapers(guide)}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
