import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { Github, Mail } from "lucide-react";
import { useTranslations } from "next-intl";

/* Topic links go to the guide itself, not to the hub it sits on: a reader
   who clicks "Housing & Rent" expects the housing guide, not the map. */
const linkColumns = [
  {
    titleKey: "guides",
    links: [
      { labelKey: "links.housingRent", href: "/guides/find-apartment-munich" },
      { labelKey: "links.kvrResidence", href: "/guides/residence-permit-students" },
      { labelKey: "links.health", href: "/guides/student-health-insurance" },
      { labelKey: "links.universityLife", href: "/guides/student-life-munich" },
      { labelKey: "links.careerJobs", href: "/guides#find-werkstudent-job" },
    ],
  },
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

  return (
    // The bottom padding clears the floating mobile nav controls, which
    // would otherwise sit on top of the last row of footer links.
    <footer className="border-t border-border bg-ground pb-20 md:pb-0">
      <div className="page-shell safe-area-bottom py-10 sm:py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-zellige/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Image
                src="/logo.png"
                alt=""
                width={32}
                height={32}
                // See Header.tsx: the optimizer's indexed re-encode of this
                // transparent PNG renders with a solid white ring in some
                // browsers, so it's served unoptimized instead.
                unoptimized
                className="h-8 w-8 rounded-full"
              />
              <span className="font-display text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Atlas Munich
              </span>
            </Link>
            <p className="mt-3 flex items-baseline gap-2 font-semibold text-acc-terra">
              <span lang="de">Servus</span>
              <span aria-hidden="true">·</span>
              <span dir="rtl" lang="ar">
                مرحبا
              </span>
            </p>
          </div>

          {/* Link columns */}
          {linkColumns.map((column) => (
            <div key={column.titleKey}>
              <h3 className="text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                {t(column.titleKey)}
              </h3>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.labelKey}>
                    <Link
                      href={link.href}
                      className="inline-block py-1 -my-1 text-[0.9375rem] text-zinc-600 underline-offset-4 outline-none transition-colors duration-200 hover:text-zinc-900 hover:underline focus-visible:text-zellige dark:text-zinc-400 dark:hover:text-zinc-50"
                    >
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Single bottom row: copyright, legal, socials */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            © {new Date().getFullYear()} Atlas Munich. {t("rights")}{" "}
            <Link
              href="https://hamzachaouki.com"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200 hover:text-zellige outline-none focus-visible:text-zellige"
            >
              Hamza Chaouki
            </Link>
          </p>

          <div className="flex items-center gap-4 py-4">
            <Link
              href="/privacy"
              className="py-2 -my-2 text-xs text-zinc-500 transition-colors hover:text-zellige dark:text-zinc-400"
            >
              {t("links.privacy")}
            </Link>
            <Link
              href="/terms"
              className="py-2 -my-2 text-xs text-zinc-500 transition-colors hover:text-zellige dark:text-zinc-400"
            >
              {t("links.terms")}
            </Link>
            <Link
              href="https://github.com/HamzaChx/Atlas-Munich"
              target="_blank"
              rel="noopener noreferrer"
              className="flex p-2 -m-1 text-zinc-500 transition-colors duration-200 hover:text-zellige dark:text-zinc-400 outline-none focus-visible:text-zellige"
            >
              <Github className="h-4 w-4" />
              <span className="sr-only">GitHub</span>
            </Link>
            <Link
              href="mailto:hamza.chaouki@tum.de"
              className="flex p-2 -m-1 text-zinc-500 transition-colors duration-200 hover:text-zellige dark:text-zinc-400 outline-none focus-visible:text-zellige"
            >
              <Mail className="h-4 w-4" />
              <span className="sr-only">Email</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
