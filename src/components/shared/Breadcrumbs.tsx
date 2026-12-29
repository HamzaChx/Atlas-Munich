import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { ChevronRight, Home } from "lucide-react";
import { Breadcrumb } from "@/types";

interface BreadcrumbsProps {
  items: Breadcrumb[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  const t = useTranslations("common");

  return (
    <nav aria-label={t("breadcrumb")} className={cn("mb-6", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300">
        <li>
          <Link
            href="/"
            className="flex items-center gap-1 p-2 -m-2 transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
          >
            <Home className="h-4 w-4" />
            <span className="sr-only">{t("home")}</span>
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-1.5">
            <ChevronRight className="h-4 w-4 opacity-50" />
            {item.href ? (
              <Link
                href={item.href}
                className="inline-block py-2 -my-2 transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-zinc-900 dark:text-zinc-50">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
