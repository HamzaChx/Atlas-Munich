"use client";

import { useTranslations } from "next-intl";

import { LegalDocument } from "@/components/legal/LegalDocument";
import { LEGAL } from "@/lib/legal-config";

export default function PrivacyPage() {
  const t = useTranslations("legal");

  return (
    <LegalDocument
      namespace="legal.privacy"
      version={LEGAL.privacy.version}
      effective={LEGAL.privacy.effective}
      sibling={{ href: "/terms", label: t("terms.title") }}
    />
  );
}
