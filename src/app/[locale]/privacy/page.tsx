"use client";

import { useTranslations } from "next-intl";

import { LegalDocument, type LegalAccent } from "@/components/legal/LegalDocument";
import { LEGAL } from "@/lib/legal-config";

/* One hue per section, on the landing tint system */
const accents: Record<string, LegalAccent> = {
  overview: { tint: "bg-zellige-soft", text: "text-zellige", dot: "bg-zellige" },
  controller: { tint: "bg-tint-blue", text: "text-acc-blue", dot: "bg-acc-blue" },
  data: { tint: "bg-tint-terra", text: "text-acc-terra", dot: "bg-acc-terra" },
  legalBasis: { tint: "bg-tint-plum", text: "text-acc-plum", dot: "bg-acc-plum" },
  storage: { tint: "bg-tint-saffron", text: "text-acc-saffron", dot: "bg-acc-saffron" },
  ai: { tint: "bg-tint-green", text: "text-acc-green", dot: "bg-acc-green" },
  recipients: { tint: "bg-tint-blue", text: "text-acc-blue", dot: "bg-acc-blue" },
  transfers: { tint: "bg-tint-plum", text: "text-acc-plum", dot: "bg-acc-plum" },
  retention: { tint: "bg-tint-saffron", text: "text-acc-saffron", dot: "bg-acc-saffron" },
  rights: { tint: "bg-zellige-soft", text: "text-zellige", dot: "bg-zellige" },
  security: { tint: "bg-tint-terra", text: "text-acc-terra", dot: "bg-acc-terra" },
  minors: { tint: "bg-tint-green", text: "text-acc-green", dot: "bg-acc-green" },
  contact: { tint: "bg-tint-blue", text: "text-acc-blue", dot: "bg-acc-blue" },
};

export default function PrivacyPage() {
  const t = useTranslations("legal");

  return (
    <LegalDocument
      namespace="legal.privacy"
      version={LEGAL.privacy.version}
      effective={LEGAL.privacy.effective}
      accents={accents}
      sibling={{ href: "/terms", label: t("terms.title") + " " + t("terms.titleHighlight") }}
    />
  );
}
