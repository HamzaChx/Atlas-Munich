import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";
import { guides } from "@/data/guides";
import { Link } from "@/i18n/navigation";
import { neededPapers } from "@/lib/guide-text";
import { plans } from "@/components/guides/detail/plans";
import { ContinueGuide } from "./ContinueGuide";

export async function ArrivalHero({ residentDesktop = false }: { residentDesktop?: boolean }) {
  const t = await getTranslations("home");
  const tTree = await getTranslations("tree");

  const checklists = guides.map((guide) => ({
    slug: guide.slug,
    section: plans[guide.slug]?.papers,
    label: tTree(`${guide.slug}._`),
    needed: neededPapers(guide),
  }));

  return (
    <section className="page-shell grid items-center gap-y-6 pb-8 pt-6 sm:py-10 md:grid-cols-[46%_54%] lg:py-12">
      <div className="md:pr-6 lg:pr-10">
        <h1 className="text-balance text-[clamp(2.5rem,11vw,4rem)] font-semibold leading-[1.02] tracking-[-0.045em] md:text-[clamp(2.5rem,5vw,4.5rem)]">
          <span className={residentDesktop ? "lg:hidden" : undefined}>
            <span className="block">{t("heroTitle")}</span>{" "}
            <span className="block">{t("heroTitleReply")}</span>
          </span>
          {residentDesktop && (
            <span className="hidden lg:block">
              <span className="block">Find your feet.</span>{" "}
              <span className="block text-zellige">Find your Munich.</span>
            </span>
          )}
        </h1>
        <p className="mt-4 max-w-[27rem] text-pretty text-lg leading-snug text-zinc-600 lg:mt-6 lg:text-xl">
          {t("heroSubtitle")}
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 lg:mt-8">
          {residentDesktop && (
            <Link
              href="/this-week"
              className={buttonVariants({ size: "lg", className: "max-lg:hidden" })}
            >
              This week in Munich <ArrowRightIcon size={18} aria-hidden="true" />
            </Link>
          )}
          <Link
            href="/guides/first-30-days-munich"
            className={buttonVariants({
              size: "lg",
              className: residentDesktop
                ? "lg:border lg:border-border lg:bg-card lg:text-zellige lg:hover:bg-zellige-soft"
                : undefined,
            })}
          >
            {t("heroCta")} <ArrowRightIcon size={18} aria-hidden="true" />
          </Link>
          <ContinueGuide guides={checklists} />
        </div>
      </div>
      <Image
        src="/illustrations/balcony.webp"
        alt=""
        width={1536}
        height={1024}
        preload
        sizes="(min-width: 1280px) 656px, (min-width: 768px) 52vw, (min-width: 480px) 440px, 94vw"
        className="mx-auto h-auto w-full max-w-[27.5rem] md:max-w-none"
      />
    </section>
  );
}
