"use client";

// ============================================
// Atlas Munich – header
//
// The bar used to be a directory: Home, Guides, Places, Tools, FAQ, About.
// Six destinations named after kinds of page, which asked the reader to work
// out which kind held their answer before they could go anywhere.
//
// Four destinations now: Ask, Map, Guides, Community. "Home" is gone because
// the logo has always done that job. On the right, only chrome a reader
// actually uses: the language, visible rather than buried in a gear menu (a
// newcomer reading French should see FR without hunting for it), and the
// theme, plus "?" for "who is behind this?", which opens About.
// ============================================

import * as React from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { LanguageSwitcher, ThemeToggle } from "@/components/shared";
import { Locale } from "@/i18n";

/** The bare mark: the button is already the circle lucide would draw. */
function QuestionMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7.5 8.2a4.6 4.6 0 0 1 9 1.4c0 3.1-4.5 3.7-4.5 6.4" />
      <path d="M12 20.25h.01" />
    </svg>
  );
}

interface NavTranslations {
  map: string;
  ask: string;
  guides: string;
  community: string;
  about: string;
}

interface HeaderProps {
  locale: Locale;
  translations: NavTranslations;
}

export function Header({ locale, translations }: HeaderProps) {
  /* From @/i18n/navigation, so the path arrives locale-stripped. The previous
     import from next/navigation meant `/fr/chat` never matched `/chat`
     and no nav item ever highlighted outside English. */
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: translations.ask, href: "/chat", active: "bg-tint-blue text-acc-blue" },
    { label: translations.map, href: "/map", active: "bg-tint-terra text-acc-terra" },
    { label: translations.guides, href: "/guides", active: "bg-tint-plum text-acc-plum" },
    { label: translations.community, href: "/community", active: "bg-tint-green text-acc-green" },
  ];

  /* The homepage opens on a dark film, so the bar stays transparent there and
     its text turns white. As soon as the reader scrolls (or on any other page)
     the regular theme surface gives the navigation a stable backdrop. */
  const overHomeHero = pathname === "/" && !scrolled;
  const headerBg = overHomeHero
    ? "bg-transparent border-b border-transparent"
    : cn("border-b border-border", pathname.startsWith("/map") ? "bg-background" : "bg-ground");
  const aboutActive = pathname === "/about";

  return (
    <header
      className={cn(
        "safe-area-top fixed top-0 z-50 w-full transition-[background-color,border-color,box-shadow] duration-500",
        headerBg
      )}
    >
      {/* Three tracks with equal-weight sides, so the nav sits on the page's
          centre line rather than wherever justify-between leaves it. */}
      <div className="page-shell grid h-14 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center sm:h-16">
        <Link
          href="/"
          className="group flex w-fit items-center gap-2 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-zellige/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:gap-2.5"
        >
          <Image
            src="/logo.png"
            alt=""
            width={36}
            height={36}
            // Next's image optimizer re-encodes this as an indexed PNG,
            // which some browsers render with the transparent corners
            // filled in solid white. The source is already a small, alpha
            // PNG, so serving it as-is avoids the bug outright.
            unoptimized
            className="h-8 w-8 rounded-full sm:h-9 sm:w-9 shadow-sm"
          />
          <span
            className={cn(
              "font-display text-lg font-bold tracking-tight transition-colors duration-500 sm:text-xl",
              overHomeHero ? "text-hero-cream" : "text-zinc-900 dark:text-zinc-50"
            )}
          >
            <span className={overHomeHero ? "text-hero-cream" : "text-zellige"}>Atlas</span> Munich
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[0.9375rem] font-semibold transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-zellige/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  overHomeHero
                    ? "text-hero-cream/85 hover:bg-hero-cream/12 hover:text-hero-cream"
                    : isActive
                      ? item.active
                      : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-foreground/[0.075] dark:hover:text-zinc-50"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Chrome, not journey. Language and theme move into the menu sheet
            on phones; "?" stays, since the bar has room for it. */}
        <div className="col-start-3 flex items-center gap-2 justify-self-end">
          <div className="hidden items-center gap-2 md:flex">
            <LanguageSwitcher
              currentLocale={locale}
              variant="segmented"
              tone={overHomeHero ? "hero" : "default"}
            />
            <ThemeToggle tone={overHomeHero ? "hero" : "default"} />
          </div>
          <Link
            href="/about"
            aria-label={translations.about}
            title={translations.about}
            aria-current={aboutActive ? "page" : undefined}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border outline-none transition-colors duration-200 focus-visible:ring-2 md:h-9 md:w-9",
              overHomeHero
                ? "border-hero-cream/25 bg-hero-cream/10 text-hero-cream hover:bg-hero-cream/20 focus-visible:ring-hero-gold"
                : aboutActive
                  ? "border-transparent bg-zellige-soft text-zellige focus-visible:ring-zellige/50"
                  : "border-border/60 bg-card text-zinc-600 shadow-sm hover:bg-muted hover:text-zinc-900 focus-visible:ring-zellige/50 dark:text-zinc-300 dark:hover:text-zinc-50"
            )}
          >
            <QuestionMark className="h-4.5 w-4.5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
