import { Link } from "@/i18n/navigation";
import { START_TOPICS } from "@/data/topics";
import { Brand } from "./Brand";
import { useTranslations } from "next-intl";

const linkColumns = [
  {
    titleKey: "resources",
    links: [
      { labelKey: "links.halalPlaces", href: "/map" },
      { labelKey: "links.faq", href: "/faq" },
      { labelKey: "links.usefulApps", href: "/guides/essential-apps-munich" },
      { labelKey: "links.aiTools", href: "/chat" },
    ],
  },
  {
    titleKey: "community",
    links: [
      { labelKey: "links.aboutUs", href: "/about" },
      { labelKey: "links.contribute", href: "/community#contribute" },
      { labelKey: "links.contact", href: "/about#contact" },
    ],
  },
];

export function Footer() {
  const t = useTranslations("footer");
  const tTopics = useTranslations("categories");
  const columns = [
    {
      key: "guides",
      links: START_TOPICS.map(({ key, href }) => ({ href, name: tTopics(`${key}.title`) })),
    },
    ...linkColumns.map(({ titleKey, links }) => ({
      key: titleKey,
      links: links.map(({ labelKey, href }) => ({ href, name: t(labelKey) })),
    })),
  ];

  return (
    <footer className="page-shell pb-[calc(6rem+env(safe-area-inset-bottom,0px))] md:pb-8">
      <div className="border-t border-border pt-6 sm:pt-10">
        <div className="grid gap-0 sm:gap-6 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="mb-4 sm:col-span-3 sm:mb-0 lg:col-span-1">
            <Brand />
          </div>
          {columns.map((column) => {
            const label = t(column.key);
            const links = (
              <ul className="sm:mt-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 sm:min-h-10 items-center text-[0.9375rem] text-zinc-600 underline-offset-4 outline-none transition-colors duration-200 hover:text-zinc-900 hover:underline focus-visible:text-zellige"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            );
            return (
              <div key={column.key}>
                <details className="group sm:hidden">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-display font-semibold [&::-webkit-details-marker]:hidden">
                    {label}
                    <span
                      className="text-xl font-normal text-zellige group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  {links}
                </details>
                <div className="hidden sm:block">
                  <h3 className="font-semibold tracking-tight">{label}</h3>
                  {links}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 text-sm text-zinc-600">
          <p>
            © {new Date().getFullYear()} Atlas Munich.{" "}
            <span className="max-sm:hidden">{t("rights")}</span>{" "}
            <a
              href="https://hamzachaouki.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block hover:underline"
            >
              Hamza Chaouki
            </a>
          </p>
          <div className="flex flex-wrap gap-x-5 font-medium [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a:hover]:underline">
            <Link href="/privacy">{t("links.privacy")}</Link>
            <Link href="/terms">{t("links.terms")}</Link>
            <a
              href="https://github.com/HamzaChx/Atlas-Munich"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a href="mailto:hamza.chaouki@tum.de">Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
