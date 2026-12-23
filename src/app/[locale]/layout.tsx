import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { fontBody, fontDisplay } from "@/lib/fonts";
import { locales, isLocale, type Locale } from "@/lib/locales";
import { blogPosts } from "@/content/blog";
import { landingPages } from "@/content/landingPages";
import { getDictionary } from "@/lib/dictionaries";
import SmoothScroll from "@/components/layout/SmoothScroll";
import ScrollProgress from "@/components/layout/ScrollProgress";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileStickyCta from "@/components/layout/MobileStickyCta";
import CookieConsent from "@/components/layout/CookieConsent";
import ContactModal from "@/components/layout/ContactModal";
import AccessibilityTool from "@/components/layout/AccessibilityTool";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteSchema } from "@/lib/schema";
import { SITE_URL } from "@/lib/siteConfig";

const germanOnlyPaths = [
  ...landingPages.map((page) => `/${page.slug}`),
  ...blogPosts.map((post) => `/blog/${post.slug}`),
];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = isLocale(localeParam) ? localeParam : "de";
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: dict.meta.title,
      template: "%s | GentleBook",
    },
    description: dict.meta.description,
    openGraph: {
      type: "website",
      locale: locale === "de" ? "de_DE" : "en_US",
      siteName: "GentleBook",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
    },
    // Bestätigungscodes aus Google Search Console und Bing Webmaster Tools
    verification: {
      // The Search Console token is public in the site's HTML metadata.
      // Preserve any existing verification configured through Vercel.
      google: Array.from(new Set([process.env.GOOGLE_SITE_VERIFICATION, "ujRMAUnmAQ4kNJADQwVWWmz8U8zaCaBRp6yosM6z4lA"].filter((value): value is string => Boolean(value)))),
      other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${fontBody.variable} ${fontDisplay.variable}`}
    >
      <body className="grain">
        <JsonLd data={siteSchema(locale)} />
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          {locale === "de" ? "Zum Inhalt springen" : "Skip to content"}
        </a>
        <ScrollProgress />
        <SmoothScroll>
          <Header locale={locale} dict={dict} germanOnlyPaths={germanOnlyPaths} />
          <main id="main-content" tabIndex={-1} className="pb-20 lg:pb-0">
            {children}
          </main>
          <Footer locale={locale} dict={dict} />
        </SmoothScroll>
        <CookieConsent />
        <ContactModal locale={locale} dict={dict} />
        <AccessibilityTool />
        <MobileStickyCta locale={locale} label={dict.nav.cta} />
      </body>
    </html>
  );
}
