import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";
import { guides } from "@/data/guides";
import { Link } from "@/i18n/navigation";
import { neededPapers } from "@/lib/guide-text";
import { plans } from "@/components/guides/detail/plans";
import { ContinueGuide } from "./ContinueGuide";

export async function ArrivalHero() {
  const t = await getTranslations("home");
  const tTree = await getTranslations("tree");

  const checklists = guides.map((guide) => ({
    slug: guide.slug,
    section: plans[guide.slug]?.papers,
    label: tTree(`${guide.slug}._`),
    needed: neededPapers(guide),
  }));

  return (
    <section className="page-shell pb-5 pt-3 sm:py-10 md:grid md:grid-cols-[46%_54%] md:items-center lg:py-12">
      {/* 2D on phones: framed balcony postcard at top (passive warmth), primary actions pushed below into the natural thumb zone. */}
      <div className="max-md:rounded-2xl max-md:border max-md:border-border/80 max-md:bg-[#fbf5e6] max-md:p-4 md:contents">
        <Image
          src="/illustrations/balcony.webp"
          alt=""
          width={1536}
          height={1024}
          preload
          sizes="(min-width: 1280px) 656px, (min-width: 768px) 52vw, (min-width: 480px) 420px, 90vw"
          className="mx-auto mb-3 h-auto max-h-[11.5rem] w-auto object-contain md:order-2 md:mb-0 md:max-h-none md:w-full"
        />
        <div className="md:order-1 md:pr-6 lg:pr-10">
          <h1 className="text-balance text-[clamp(2rem,9.2vw,2.65rem)] font-semibold leading-[1.03] tracking-[-0.04em] md:text-[clamp(2.5rem,5vw,4.5rem)] md:leading-[1.02] md:tracking-[-0.045em]">
            <span className="block">{t("heroTitle")}</span>{" "}
            <span className="block">{t("heroTitleReply")}</span>
          </h1>
          <p className="mt-2.5 max-w-[27rem] text-pretty text-base leading-snug text-zinc-600 md:mt-4 md:text-lg lg:mt-6 lg:text-xl">
            {t("heroSubtitle")}
          </p>
          {/* Desktop actions stay inline with the hero text */}
          <div className="mt-6 hidden flex-wrap items-center gap-x-6 gap-y-2 md:flex lg:mt-8">
            <Link href="/guides/first-30-days-munich" className={buttonVariants({ size: "lg" })}>
              {t("heroCta")} <ArrowRightIcon size={18} aria-hidden="true" />
            </Link>
            <ContinueGuide guides={checklists} />
          </div>
        </div>
      </div>

      {/* Mobile thumb-zone CTA strip directly beneath the postcard */}
      <div className="mt-3 flex flex-wrap items-center gap-2 md:hidden">
        <Link
          href="/guides/first-30-days-munich"
          className={buttonVariants({
            size: "lg",
            className: "min-h-12 flex-1 justify-center rounded-xl",
          })}
        >
          {t("heroCta")} <ArrowRightIcon size={18} aria-hidden="true" />
        </Link>
        <ContinueGuide guides={checklists} pill />
      </div>
    </section>
  );
}
