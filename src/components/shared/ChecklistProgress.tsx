"use client";

import { useTranslations } from "next-intl";
import { CheckIcon } from "@phosphor-icons/react/dist/ssr";
import { useChecklistDone } from "@/lib/checklist";

/** "1 of 2 ready" on a guide's card, once the reader has ticked something. */
export function ChecklistProgress({ slug, needed }: { slug: string; needed: string[] }) {
  const t = useTranslations("guidePage.dossier");
  const done = useChecklistDone(slug, needed);
  if (done === 0) return null;
  return (
    <span className="inline-flex items-center gap-1.5 font-semibold text-zellige">
      <CheckIcon size={16} weight="bold" aria-hidden="true" />
      {t("progress", { done, total: needed.length })}
    </span>
  );
}
