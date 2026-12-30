import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Link } from "@/i18n/navigation";
import { JoinPanel } from "@/components/community/JoinPanel";
import { OutingCards } from "@/components/resident/ResidentPlans";

export const metadata: Metadata = {
  title: "This week in Munich",
  robots: { index: false, follow: false },
};

const briefs = [
  [
    "Getting around",
    "Check the tram before you leave",
    "Check current U-Bahn, tram and bus changes with MVG before heading out.",
    "MVG service notices",
    "https://www.mvg.de/verbindungen/betriebsmeldungen?lang=de",
  ],
  [
    "Tech & makers",
    "A calendar for Munich’s tech scene",
    "Browse public workshops, demo days and meetups from UnternehmerTUM.",
    "EntrepreneurTUM events",
    "https://www.unternehmertum.de/events/?lang=de",
  ],
  [
    "Culture",
    "A Munich film collective tells stories of home",
    "A past Shoufli programme turned a writing workshop into a collective short film about memory and belonging.",
    "Import Export archive",
    "https://import-export.cc/event/shoufli-letters-from-home/",
  ],
] as const;

export default async function ThisWeekPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "en") notFound();
  setRequestLocale(locale);

  return (
    <>
      <div className="page-shell py-9 lg:py-14">
        <p className="mb-3 text-sm font-bold tracking-widest text-zellige uppercase">
          Sample edition
        </p>
        <h1 className="display-title">This week in Munich</h1>
        <p className="mt-4 mb-8 text-lg text-zinc-600">
          What’s changing, what’s happening, and where to go.
        </p>
        <section
          aria-label="Munich updates"
          className="grid items-start gap-4 lg:grid-cols-[1.15fr_1fr]"
        >
          <article className="overflow-hidden rounded-2xl border border-border bg-white">
            <figure>
              <Image
                src="/resident-preview/monacensia.jpg"
                alt="The exterior of the Hildebrandhaus in Munich"
                width={1280}
                height={853}
                sizes="(min-width: 1024px) 45vw, 95vw"
                className="aspect-[16/8] w-full object-cover"
                preload
              />
              <figcaption className="bg-muted px-5 py-2 text-xs text-zinc-600">
                <a
                  className="underline"
                  href="https://commons.wikimedia.org/wiki/File:Hildebrandhaus_der_Monacensia.jpg"
                >
                  Fentriss, Wikimedia Commons
                </a>{" "}
                ·{" "}
                <a className="underline" href="https://creativecommons.org/publicdomain/zero/1.0/">
                  CC0 1.0
                </a>
              </figcaption>
            </figure>
            <div className="p-5 sm:p-6">
              <p className="text-sm font-bold text-zellige">City life · Bogenhausen</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">
                Inside a Munich literary archive
              </h2>
              <p className="mt-3 text-zinc-600">
                A past edition of Monacensia’s archive series introduced the Janssen sisters.
                Explore the library’s current programme for the next public visit.
              </p>
              <a
                href="https://ru.muenchen.de/2026/239"
                className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
              >
                Rathaus Umschau archive <ArrowUpRightIcon size={16} aria-hidden="true" />
              </a>
            </div>
          </article>
          <div className="grid gap-3">
            {briefs.map(([category, title, description, source, href]) => (
              <article className="rounded-2xl border border-border bg-white p-5" key={title}>
                <p className="text-sm font-bold text-zellige">{category}</p>
                <h2 className="mt-1 text-xl font-bold">{title}</h2>
                <p className="mt-1 text-zinc-600">{description}</p>
                <a
                  href={href}
                  className="inline-flex min-h-10 items-center gap-2 font-semibold text-zellige hover:underline"
                >
                  {source} <ArrowUpRightIcon size={16} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>
        <section aria-labelledby="weekend-plans" className="mt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 id="weekend-plans" className="display-section">
              The weekend
            </h2>
            <Link
              href="/plans"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
            >
              All ready-made plans <ArrowRightIcon size={18} aria-hidden="true" />
            </Link>
          </div>
          <OutingCards />
        </section>
      </div>
      <div id="community" className="scroll-mt-24 pb-12">
        <JoinPanel />
      </div>
    </>
  );
}
