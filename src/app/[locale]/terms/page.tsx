"use client";

import { useTranslations } from "next-intl";

import { LegalDocument } from "@/components/legal/LegalDocument";
import { LEGAL } from "@/lib/legal-config";

export default function TermsPage() {
  const t = useTranslations("legal");

  return (
    <LegalDocument
      namespace="legal.terms"
      version={LEGAL.terms.version}
      effective={LEGAL.terms.effective}
      sibling={{ href: "/privacy", label: t("privacy.title") }}
    />
  );
}
