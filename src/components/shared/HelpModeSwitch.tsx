import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/** 7A on mobile: segmented switch linking Quick Answers (/faq) and About us (/about). */
export function HelpModeSwitch({ active }: { active: "faq" | "about" }) {
  const tm = useTranslations("mobile");

  return (
    <nav
      aria-label={tm("questionsTab")}
      className="mb-4 grid grid-cols-2 rounded-xl bg-muted p-1 text-sm font-semibold sm:hidden"
    >
      <Link
        href="/faq"
        aria-current={active === "faq" ? "page" : undefined}
        className={cn(
          "flex min-h-11 items-center justify-center rounded-lg transition-colors",
          active === "faq" ? "bg-card text-zellige shadow-sm" : "text-zinc-600"
        )}
      >
        {tm("questionsTab")}
      </Link>
      <Link
        href="/about"
        aria-current={active === "about" ? "page" : undefined}
        className={cn(
          "flex min-h-11 items-center justify-center rounded-lg transition-colors",
          active === "about" ? "bg-card text-zellige shadow-sm" : "text-zinc-600"
        )}
      >
        {tm("aboutTab")}
      </Link>
    </nav>
  );
}
