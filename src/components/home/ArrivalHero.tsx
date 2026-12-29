import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";

export async function ArrivalHero() {
  const t = await getTranslations("home");

  return (
    <section className="page-shell grid items-center gap-y-6 pb-8 pt-6 sm:py-10 md:grid-cols-[46%_54%] lg:py-12">
      <div className="md:pr-6 lg:pr-10">
        <h1 className="text-balance text-[clamp(2.5rem,11vw,4rem)] font-semibold leading-[1.02] tracking-[-0.045em] md:text-[clamp(2.5rem,5vw,4.5rem)]">
          <span className="block">{t("heroTitle")}</span>{" "}
          <span className="block">{t("heroTitleReply")}</span>
        </h1>
        <p className="mt-4 max-w-[27rem] text-pretty text-lg leading-snug text-zinc-600 lg:mt-6 lg:text-xl">
          {t("heroSubtitle")}
        </p>
        <Link
          href="/guides/first-30-days-munich"
          className={buttonVariants({ size: "lg", className: "mt-6 lg:mt-8" })}
        >
          {t("heroCta")} <ArrowRightIcon size={18} aria-hidden="true" />
        </Link>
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
