"use client";

import { Copy } from "lucide-react";
import { useState } from "react";
import { useTranslations } from "next-intl";

export function CopyExample({ text }: { text: string }) {
  const t = useTranslations("guidePage.journey");
  const [label, setLabel] = useState("copy");
  return (
    <button
      type="button"
      className="inline-flex min-h-11 items-center gap-2 text-start font-semibold text-zellige hover:underline print:hidden"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setLabel("copied");
        } catch {
          setLabel("copyFailed");
        }
      }}
    >
      <Copy size={17} aria-hidden />
      <span aria-live="polite">{t(label)}</span>
    </button>
  );
}
