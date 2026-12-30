import { Link } from "@/i18n/navigation";
import { Brand } from "./Brand";
import { useTranslations } from "next-intl";

const LINK =
  "inline-flex min-h-11 items-center underline-offset-4 transition-colors hover:text-zinc-900 hover:underline";

const pages = [
  ["guides", "/guides"],
  ["map", "/map"],
  ["ask", "/chat"],
  ["faq", "/faq"],
  ["about", "/about"],
] as const;

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="page-shell pb-[calc(8.75rem+env(safe-area-inset-bottom,0px))] md:pb-8">
      <div className="border-t border-border pt-5">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
          <Brand />
          <nav className="flex flex-wrap gap-x-6 font-semibold text-zinc-700">
            {pages.map(([key, href]) => (
              <Link key={href} href={href} className={LINK}>
                {nav(key)}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-8 text-sm text-zinc-600">
          <p>
            © {new Date().getFullYear()}{" "}
            <a
              href="https://hamzachaouki.com"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              Hamza Chaouki
            </a>
          </p>
          <div className="flex flex-wrap gap-x-5">
            <Link href="/privacy" className={LINK}>
              {t("links.privacy")}
            </Link>
            <Link href="/terms" className={LINK}>
              {t("links.terms")}
            </Link>
            <a
              href="https://github.com/HamzaChx/Atlas-Munich"
              target="_blank"
              rel="noopener noreferrer"
              className={LINK}
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
