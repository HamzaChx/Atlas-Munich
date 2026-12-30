"use client";

import * as React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { readTicks } from "@/lib/checklist";

/**
 * Takes a returning reader back to the checklist they started. Shows nothing
 * to anyone who has not ticked a paper yet, or has them all.
 */
export function ContinueGuide({
  guides,
}: {
  guides: { slug: string; section?: string; label: string; needed: string[] }[];
}) {
  const t = useTranslations("guidePage.dossier");
  const [open, setOpen] = React.useState<{
    slug: string;
    section?: string;
    label: string;
    done: number;
  }>();

  React.useEffect(() => {
    for (const { slug, section, label, needed } of guides) {
      const done = readTicks(slug, needed).size;
      if (done > 0 && done < needed.length) {
        setOpen({ slug, section, label, done });
        return;
      }
    }
  }, [guides]);

  if (!open) return null;
  const total = guides.find((guide) => guide.slug === open.slug)!.needed.length;
  return (
    <Link
      href={`/guides/${open.slug}${open.section ? `#${open.section}` : ""}`}
      className="inline-flex min-h-11 items-center font-semibold text-zellige underline-offset-4 hover:underline"
    >
      {open.label}: {t("progress", { done: open.done, total })}
    </Link>
  );
}
