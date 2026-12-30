import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, ArrowUpRight, ChevronDown, TriangleAlert } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { GuideFreshness } from "@/components/shared/GuideFreshness";
import { GuideInlineMarkdown, GuideMarkdown } from "@/components/shared/GuideMarkdown";
import { GuideUpdates } from "@/components/shared/GuideUpdates";
import { buttonVariants } from "@/components/ui/button";
import { GUIDE_ART } from "@/lib/category-accents";
import { freshnessAt } from "@/lib/date";
import { cn } from "@/lib/utils";
import type { Guide } from "@/types";
import { buildings } from "../neighborhood/catalog";
import { CopyExample } from "./CopyExample";
import { GuideNavigator } from "./GuideNavigator";
import { Situations } from "./Situations";
import { plans } from "./plans";

function GuidePanels({ guide }: { guide: Guide }) {
  const t = useTranslations("guidePage");
  const tree = useTranslations("tree");
  const plan = plans[guide.slug] ?? { mode: guide.ordered ? "route" : "topics" };
  const dossier = guide.dossier;
  const registration = guide.slug === "register-address";
  const steps = guide.sections.map((section) => {
    const { id } = section;
    const updates = guide.updates?.filter((update) => plan.changes?.[update.id] === id);
    const action = plan.action === id ? dossier?.action : undefined;
    const tools = (guide.resources ?? []).filter((resource) =>
      plan.tools?.[id]?.includes(resource.id)
    );
    const papers = plan.papers === id && Boolean(dossier?.documents.length);
    const example =
      plan.example === id ? section.content.match(/^\*([^*\n]+)\*$/m)?.[1] : undefined;
    const more =
      registration && (id === "when-to-register" || id === "what-you-need")
        ? t(`anmeldung.more.${id}`)
        : plan.mode === "route" && papers && !plan.detailsFirst && !section.subsections?.length
          ? t("journey.details")
          : undefined;
    return {
      id,
      title: section.title,
      urgentAnswer: id === "emergencies" ? section.answer : undefined,
      label: registration ? t(`anmeldung.${id}`) : tree(`${guide.slug}.${id}`),
      anchors: section.subsections?.map((sub) => sub.id) ?? [],
      more,
      detailsFirst: papers && plan.detailsFirst,
      confirmation:
        plan.mode === "route" && (!papers || plan.confirmSubmission)
          ? t(`${registration ? "anmeldung" : "journey"}.confirm.${id}`)
          : undefined,
      checklist:
        papers && dossier
          ? {
              slug: guide.slug,
              guideTitle: guide.title,
              dossier,
              checklistOnly: true,
              verifiedAt: guide.lastVerified,
              source: guide.primarySource,
              className: "mt-5",
            }
          : undefined,
      intro: (
        <>
          <h2 id={`heading-${id}`} className="display-section">
            {section.title}
          </h2>
          {updates?.length ? <GuideUpdates updates={updates} className="mt-4" /> : null}
          {action && (
            <a
              className={buttonVariants({ className: "mt-4 max-w-full text-center" })}
              href={action.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {action.title}
              <ArrowUpRight size={18} aria-hidden />
            </a>
          )}
          <p className="mt-3 text-pretty text-lg leading-relaxed">{section.answer}</p>
          {section.warning && (
            <p className="mt-4 flex items-start gap-3 rounded-xl bg-tint-saffron p-4 [&_a]:underline">
              <TriangleAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
              <span>
                <strong>{t("warning")}.</strong>{" "}
                <GuideInlineMarkdown>{section.warning}</GuideInlineMarkdown>
              </span>
            </p>
          )}
          {registration && action && (
            <dl className="mt-5 grid gap-3 sm:grid-cols-2">
              {dossier?.facts
                .filter((fact) => fact.kind !== "deadline")
                .map((fact) => (
                  <div key={fact.id}>
                    <dt className="font-semibold">{t(`dossier.kinds.${fact.kind}`)}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
            </dl>
          )}
          {registration && papers && (
            <Link
              className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
              href="/guides/registration-exceptions#landlord-refuses"
            >
              {t("anmeldung.missing")} <ArrowRight className="size-4 shrink-0" aria-hidden />
            </Link>
          )}
          {tools.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-x-5">
              {tools.map((resource) => (
                <a
                  key={resource.id}
                  className="inline-flex min-h-11 items-center gap-1 font-semibold text-zellige underline underline-offset-4"
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {resource.title}
                  <ArrowUpRight size={16} className="shrink-0" aria-hidden />
                </a>
              ))}
            </div>
          )}
        </>
      ),
      details: (
        <>
          <GuideMarkdown className="mt-5">{section.content}</GuideMarkdown>
          {example && <CopyExample text={example} />}
          {section.subsections?.map((sub) => (
            <div key={sub.id} id={sub.id} tabIndex={-1} className="mt-6 scroll-mt-28">
              <h3 className="mb-2 font-display text-xl font-semibold">{sub.title}</h3>
              <GuideMarkdown>{sub.content}</GuideMarkdown>
            </div>
          ))}
          {plan.next && section === guide.sections.at(-1) && (
            <Link
              href={`/guides/${plan.next}`}
              className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-zellige hover:underline"
            >
              {tree(`${plan.next}._`)}
              <ArrowRight size={18} className="shrink-0" aria-hidden />
            </Link>
          )}
        </>
      ),
    };
  });

  return (
    <GuideNavigator
      key={guide.slug}
      slug={guide.slug}
      mode={plan.mode}
      priority={plan.priority}
      steps={steps}
    />
  );
}

export function GuideExperience({ guide, tasks }: { guide: Guide; tasks: Guide[] }) {
  const t = useTranslations();
  const building = buildings.find((entry) => entry.key === guide.categoryKey);
  const overview = tasks.length > 0;
  const generalUpdates = guide.updates?.filter(
    (update) => !plans[guide.slug]?.changes?.[update.id]
  );
  return (
    <div
      className="min-w-0 [overflow-wrap:anywhere] [&_:is(h1,h2,h3,p,li)]:[overflow-wrap:anywhere]"
      style={
        {
          "--building": building?.color ?? "var(--zellige)",
          "--building-tint": building?.tint ?? "var(--zellige-soft)",
        } as React.CSSProperties
      }
    >
      <nav
        className="mb-3 flex flex-wrap items-center gap-x-3 text-sm font-semibold text-[var(--building)] print:hidden"
        aria-label={t("common.breadcrumb")}
      >
        <Link
          href={`/guides#${guide.parent ?? guide.slug}`}
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 hover:underline"
        >
          {building && <building.Icon size={17} aria-hidden />}
          <span className={guide.parent ? "max-[360px]:sr-only" : undefined}>
            {building ? t(`neighborhood.buildings.${building.theme}.name`) : t("nav.guides")}
          </span>
        </Link>
        {guide.parent && (
          <>
            <span aria-hidden>/</span>
            <Link
              className="inline-flex min-h-11 items-center hover:underline"
              href={`/guides/${guide.parent}`}
            >
              {t("guidePage.journey.situations")}
            </Link>
          </>
        )}
      </nav>
      <div className="mb-5 flex items-center justify-between gap-3 sm:mb-7">
        <h1 className="display-title min-w-0 hyphens-auto [--title-size:clamp(1.75rem,4vw,2.875rem)]">
          {guide.title}
        </h1>
        <Image
          src={GUIDE_ART[guide.categoryKey]}
          alt=""
          width={144}
          height={144}
          className={cn(
            "size-16 shrink-0 self-start sm:size-28 print:hidden",
            guide.title.split(/\s+/).some((word) => word.length > 14) && "max-[399px]:hidden"
          )}
        />
      </div>
      {overview ? (
        <>
          <p className="mb-7 max-w-[38rem] text-pretty text-zinc-700 sm:text-lg">{guide.summary}</p>
          <Situations guide={guide} tasks={tasks} />
        </>
      ) : (
        <>
          {generalUpdates?.length ? (
            <GuideUpdates className="mb-5" updates={generalUpdates} />
          ) : null}
          {guide.dossier && guide.slug !== "register-address" && (
            <details className="group mb-4 print:[&::details-content]:[content-visibility:visible]">
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-base font-semibold text-[var(--building)] hover:underline">
                {t("guidePage.journey.facts")}
                <ChevronDown className="size-4 group-open:rotate-180" aria-hidden />
              </summary>
              <p className="mb-4 text-pretty text-zinc-700">{guide.summary}</p>
              <dl className="mb-6 grid gap-4 sm:grid-cols-2">
                {guide.dossier.facts.map((fact) => (
                  <div key={fact.id}>
                    <dt className="font-semibold">{t(`guidePage.dossier.kinds.${fact.kind}`)}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </details>
          )}
          <GuidePanels guide={guide} />
        </>
      )}
      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-zinc-600">
        <GuideFreshness
          verifiedAt={guide.lastVerified}
          source={guide.primarySource}
          initial={freshnessAt(guide.lastVerified)}
        />
      </div>
    </div>
  );
}
