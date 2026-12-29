import { useTranslations } from "next-intl";

/**
 * Advice that only applies to readers from Morocco, in the red of the logo.
 * In a guide's markdown it is written as a blockquote ("> ..."). Red is
 * kept for the Moroccan side of the site, so it always means the same thing.
 */
export function FromMoroccoNote({ children }: { children: React.ReactNode }) {
  const t = useTranslations("guidePage");
  return (
    <aside className="max-w-[42.5rem] rounded-2xl bg-tint-bloom px-5 py-4 text-base leading-relaxed text-foreground">
      <p className="font-semibold text-bloom">{t("fromMorocco")}</p>
      {children}
    </aside>
  );
}
