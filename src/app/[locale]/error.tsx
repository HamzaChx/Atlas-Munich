"use client";

import { buttonVariants } from "@/components/ui/button";
import { useEffect } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { TroubleField, troubleLink } from "@/components/shared/TroubleField";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations("errors");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] bg-ground pb-20 sm:pb-28">
      <TroubleField title={t("errorTitle")} description={t("errorDescription")}>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="button" onClick={reset} className={buttonVariants()}>
            {t("tryAgain")}
          </button>
          <Link href="/" className={troubleLink}>
            {t("backHome")}
          </Link>
        </div>
      </TroubleField>
    </div>
  );
}
