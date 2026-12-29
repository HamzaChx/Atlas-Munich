import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ShareButton } from "@/components/shared";
import { PageHead } from "@/components/shared/PageHead";
import { JoinOptions } from "@/components/community/JoinOptions";
import { WHATSAPP_COMMUNITY_URL, WHATSAPP_QR_SRC } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { pageMetadata } from "@/lib/metadata";

/** The one link under each way to help. */
const ACTION =
  "inline-flex min-h-11 items-center font-semibold underline decoration-current/30 underline-offset-4 hover:decoration-current";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hubs" });

  return pageMetadata({
    locale,
    path: "/community",
    title: `${t("community.title")} ${t("community.titleHighlight")}`,
    description: t("community.subtitle"),
  });
}

/**
 * The fourth step of the journey, and the one that holds people rather than
 * instructions. It used to be three stacked sections at the bottom of /about,
 * which meant the WhatsApp group, the way to contribute and the way to reach
 * us were each a scroll apart. The group comes first and largest: joining it
 * is what the page is for.
 */
export default async function CommunityPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("hubs");
  const c = await getTranslations("community");
  const a = await getTranslations("about");
  const tChat = await getTranslations("chatbot.ui");

  const ways = [
    {
      key: "suggestUpdates",
      action: (
        <a href="mailto:hamza.chaouki@tum.de" className={cn(ACTION, "text-acc-blue")}>
          {a("contribute.contactUs")}
        </a>
      ),
    },
    {
      key: "spreadTheWord",
      action: (
        <ShareButton
          variant="ghost"
          text={a("contribute.share")}
          showIcon={false}
          className={cn(ACTION, "rounded-none px-0 text-base text-acc-terra hover:bg-transparent")}
        />
      ),
    },
    {
      key: "github",
      action: (
        <a
          href="https://github.com/HamzaChx/Atlas-Munich"
          target="_blank"
          rel="noopener noreferrer"
          className={cn(ACTION, "text-acc-green")}
        >
          {a("contributors.contributeOnGithub")}
        </a>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-ground">
      <PageHead title={`${t("community.title")} ${t("community.titleHighlight")}`} />

      {/* ========== JOIN THE GROUP ========== */}
      <section aria-labelledby="join" className="page-shell">
        <div className="grid items-center gap-10 rounded-[2rem] bg-tint-green p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:p-14">
          <div>
            <h2 id="join" className="display-section text-zinc-900 dark:text-zinc-50">
              {c("title")} {c("titleHighlight")}
            </h2>
            <p className="mt-4 max-w-[36rem] text-pretty text-lg leading-relaxed text-zinc-700 dark:text-zinc-200">
              {c("subtitle")}
            </p>
            <JoinOptions whatsappUrl={WHATSAPP_COMMUNITY_URL} />
          </div>
          {/* On a wide screen the phone is in the reader's hand, not under the
              cursor: the code is simply there, at a size it can focus on. */}
          <figure className="hidden w-64 lg:block">
            <Image
              src={WHATSAPP_QR_SRC}
              alt={tChat("qrAlt")}
              unoptimized
              width={400}
              height={400}
              className="h-64 w-64 rounded-3xl bg-white p-4"
            />
            <figcaption className="mt-3 text-pretty text-center text-sm leading-snug text-zinc-700 dark:text-zinc-200">
              {c("qrInstructions")}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ========== CONTRIBUTE ========== */}
      <section
        id="contribute"
        aria-labelledby="contribute-title"
        className="page-shell grid scroll-mt-20 gap-x-16 gap-y-8 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      >
        <div>
          <h2 id="contribute-title" className="display-section text-zinc-900 dark:text-zinc-50">
            {a("contribute.title")}
          </h2>
        </div>
        <ul className="divide-y divide-border">
          {ways.map((way) => (
            <li
              key={way.key}
              className="flex flex-wrap items-center justify-between gap-x-6 py-4 first:pt-0"
            >
              <h3 className="display-wide text-xl font-extrabold tracking-[-0.025em] text-zinc-900 sm:text-2xl dark:text-zinc-50">
                {a(`contribute.${way.key}`)}
              </h3>
              {way.action}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
