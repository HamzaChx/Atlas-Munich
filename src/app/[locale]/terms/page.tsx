"use client";

import { useTranslations } from "next-intl";

import { LegalDocument, type LegalAccent } from "@/components/legal/LegalDocument";
import { LEGAL } from "@/lib/legal-config";

/* One hue per section, on the landing tint system */
const accents: Record<string, LegalAccent> = {
  overview: { tint: "bg-zellige-soft", text: "text-zellige", dot: "bg-zellige" },
  scope: { tint: "bg-tint-blue", text: "text-acc-blue", dot: "bg-acc-blue" },
  service: { tint: "bg-tint-green", text: "text-acc-green", dot: "bg-acc-green" },
  acceptableUse: { tint: "bg-tint-terra", text: "text-acc-terra", dot: "bg-acc-terra" },
  ai: { tint: "bg-tint-saffron", text: "text-acc-saffron", dot: "bg-acc-saffron" },
  content: { tint: "bg-tint-plum", text: "text-acc-plum", dot: "bg-acc-plum" },
  ip: { tint: "bg-tint-blue", text: "text-acc-blue", dot: "bg-acc-blue" },
  liability: { tint: "bg-tint-terra", text: "text-acc-terra", dot: "bg-acc-terra" },
  termination: { tint: "bg-tint-plum", text: "text-acc-plum", dot: "bg-acc-plum" },
  changes: { tint: "bg-tint-saffron", text: "text-acc-saffron", dot: "bg-acc-saffron" },
  law: { tint: "bg-zellige-soft", text: "text-zellige", dot: "bg-zellige" },
};

export default function TermsPage() {
  const t = useTranslations("legal");

  return (
    <LegalDocument
      namespace="legal.terms"
      version={LEGAL.terms.version}
      effective={LEGAL.terms.effective}
      accents={accents}
      sibling={{ href: "/privacy", label: t("privacy.title") + " " + t("privacy.titleHighlight") }}
    />
  );
}
