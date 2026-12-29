import type { Metadata, Viewport } from "next";
import { Archivo, Hanken_Grotesk } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { SerwistProvider } from "@serwist/next/react";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Header, ConditionalFooter, MobileNav } from "@/components/layout";
import { ThemeProvider } from "@/components/shared";
import { ChatbotWrapper } from "@/components/chatbot";
import { InstallBanner } from "@/components/pwa/InstallBanner";
import { DevServiceWorkerCleanup } from "@/components/pwa/DevServiceWorkerCleanup";
import { routing, type Locale } from "@/i18n";
import { hasLocale } from "next-intl";
import { translatedMetadata } from "@/lib/metadata";
import { BASE_URL } from "@/lib/urls";
import { notFound } from "next/navigation";
import "../globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = (
    hasLocale(routing.locales, rawLocale) ? rawLocale : routing.defaultLocale
  ) as Locale;
  const t = await getTranslations({ locale, namespace: "meta" });
  const { openGraph, twitter } = await translatedMetadata(locale, "home", "/");

  return {
    metadataBase: new URL(BASE_URL),
    title: { default: t("home.title"), template: "%s | Atlas Munich" },
    description: t("home.description"),
    manifest: "/manifest.webmanifest",
    authors: [{ name: "Atlas Munich Team", url: BASE_URL }],
    creator: "Atlas Munich Team",
    publisher: "Atlas Munich",
    openGraph,
    twitter,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "-GZmYKhOD0IyzbpHSEwRSyH0FVDFivjMcv-lCJWFlRI",
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Without `cover`, iOS keeps the page inside the safe area and every
  // env(safe-area-inset-*) in the stylesheet resolves to 0 — which would make
  // the tab bar's and the chat composer's inset padding silently do nothing.
  viewportFit: "cover",
  // Not capped: pinch-zoom is how a lot of people read on a phone, and
  // blocking it fails WCAG 1.4.4.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

/** Prerender all three locales at build time instead of rendering on demand. */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: rawLocale } = await params;
  if (!hasLocale(routing.locales, rawLocale)) notFound();
  const locale = rawLocale as Locale;

  // Opts this subtree into static rendering: without it, anything reached
  // through `getTranslations` falls back to dynamic rendering.
  setRequestLocale(locale);

  const messages = await getMessages();

  // Two namespaces account for ~86 KB of the 118 KB message file and are each
  // needed by exactly one part of the site, yet a single provider here would
  // embed both in the HTML of every page — twice, since the RSC payload
  // repeats it. They are supplied closer to where they're read instead:
  //   placesData → resolved on the server in /map, never sent to the client
  //   legal      → a nested provider in the /privacy and /terms layouts
  const clientMessages = { ...messages };
  delete clientMessages.placesData;
  delete clientMessages.legal;
  // Read by generateMetadata only.
  delete clientMessages.meta;

  // The four destinations and About, handed to the header as props so it does not have
  // to pull the whole nav namespace client-side.
  const navTranslations = messages.nav as {
    map: string;
    ask: string;
    guides: string;
    community: string;
    about: string;
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        url: BASE_URL,
        name: "Atlas Munich",
        description:
          "The complete starter guide for Moroccan students and professionals in Munich.",
        inLanguage: ["en", "fr", "de"],
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${BASE_URL}/guides?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        name: "Atlas Munich",
        url: BASE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${BASE_URL}/logo.png`,
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "hamza.chaouki@tum.de",
          contactType: "customer support",
        },
        sameAs: ["https://github.com/HamzaChx/Atlas-Munich"],
        founder: [
          { "@id": `${BASE_URL}/#hamza-chaouki` },
          { "@id": `${BASE_URL}/#mohamed-nejjar` },
        ],
      },
      {
        "@type": "Person",
        "@id": `${BASE_URL}/#hamza-chaouki`,
        name: "Hamza Chaouki",
        jobTitle: "Founder & Developer",
        url: "https://hamzachaouki.com/",
        sameAs: ["https://hamzachaouki.com/"],
        worksFor: { "@id": `${BASE_URL}/#organization` },
      },
      {
        "@type": "Person",
        "@id": `${BASE_URL}/#mohamed-nejjar`,
        name: "Mohamed Nejjar",
        jobTitle: "Founder & AI Specialist",
        url: "https://mohamednejjar.com/",
        sameAs: ["https://mohamednejjar.com/"],
        worksFor: { "@id": `${BASE_URL}/#organization` },
      },
    ],
  };

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={[archivo.variable, hanken.variable, "antialiased"].join(" ")}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background transition-colors" suppressHydrationWarning>
        {/* The worker is emitted by `serwist build`, which only runs on a
            production build, so there is nothing to register in dev. */}
        <SerwistProvider swUrl="/sw.js" disable={process.env.NODE_ENV !== "production"}>
          <NextIntlClientProvider messages={clientMessages}>
            {/* Light is the product default: dark exists only for a visitor
                who explicitly flips ThemeToggle, not because their OS says
                so. Once they do, next-themes persists that choice in
                localStorage and it wins on every later visit. */}
            <ThemeProvider
              attribute="class"
              defaultTheme="light"
              enableSystem={false}
              disableTransitionOnChange
            >
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-zinc-900 focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-zellige focus:ring-offset-2 dark:focus:bg-zinc-50 dark:focus:text-zinc-900"
              >
                {(messages.common as { skipToContent: string }).skipToContent}
              </a>
              <Header locale={locale} translations={navTranslations} />
              <main id="main-content" className="pt-(--header-h)">
                {children}
              </main>
              <ConditionalFooter />
              <MobileNav locale={locale} />
              <InstallBanner />
              <ChatbotWrapper />
              <DevServiceWorkerCleanup />
            </ThemeProvider>
          </NextIntlClientProvider>
        </SerwistProvider>
        {process.env.NODE_ENV === "production" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
