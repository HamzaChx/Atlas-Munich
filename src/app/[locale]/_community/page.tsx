import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ShareButton } from "@/components/shared";
import { PageHead } from "@/components/shared/PageHead";
import { JoinPanel } from "@/components/community/JoinPanel";
import { cn } from "@/lib/utils";
import { translatedMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL } from "@/lib/site-config";

/** The one link under each way to help. */
const ACTION =
  "inline-flex min-h-11 items-center font-semibold underline decoration-current/30 underline-offset-4 hover:decoration-current";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  return translatedMetadata(locale, "community", "/community");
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
  const a = await getTranslations("about");

  const ways = [
    {
      key: "suggestUpdates",
      action: (
        <a href={`mailto:${CONTACT_EMAIL}`} className={cn(ACTION, "text-zellige")}>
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
          className={cn(ACTION, "rounded-none px-0 text-base text-zellige hover:bg-transparent")}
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
          className={cn(ACTION, "text-zellige")}
        >
          {a("contributors.contributeOnGithub")}
        </a>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-ground">
      <PageHead title={t("community.title")} />

      {/* ========== JOIN THE GROUP ========== */}
      <JoinPanel />

      {/* ========== CONTRIBUTE ========== */}
      <section
        id="contribute"
        aria-labelledby="contribute-title"
        className="page-shell grid scroll-mt-20 gap-x-16 gap-y-5 py-10 sm:py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      >
        <div>
          <h2 id="contribute-title" className="display-section text-zinc-900">
            {a("contribute.title")}
          </h2>
        </div>
        <ul className="divide-y divide-border">
          {ways.map((way) => (
            <li
              key={way.key}
              className="flex flex-wrap items-center justify-between gap-x-6 py-4 first:pt-0"
            >
              <h3 className="display-wide text-lg font-semibold tracking-tight sm:text-xl">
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
