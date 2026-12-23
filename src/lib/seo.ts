import type { Metadata } from "next";
import { seoPages, type SeoPage } from "@/content/seo";
import { isLocale, localizedPath, type Locale } from "@/lib/locales";

/** Vorschaubild beim Teilen (app/[locale]/opengraph-image.tsx). */
export function ogImages(locale: Locale) {
  return [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: "GentleBook" }];
}

/**
 * Vollständige Metadaten einer Seite: Canonical, hreflang, Open Graph, Twitter.
 * `path` ohne Sprachpräfix. `absolute`: Titel enthält den Markennamen bereits.
 */
export function buildMetadata({
  locale,
  path,
  title,
  description,
  bilingual = true,
  absolute = false,
  article,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  bilingual?: boolean;
  absolute?: boolean;
  article?: { publishedTime: string; modifiedTime: string };
}): Metadata {
  const url = localizedPath(locale, path);
  const base = {
    locale: locale === "de" ? "de_DE" : "en_US",
    siteName: "GentleBook",
    title,
    description,
    url,
    images: ogImages(locale),
  };
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      ...(bilingual && {
        languages: { de: localizedPath("de", path), en: localizedPath("en", path), "x-default": localizedPath("de", path) },
      }),
    },
    openGraph: article ? { ...base, type: "article", ...article } : { ...base, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: ogImages(locale) },
  };
}

/** generateMetadata für die zweisprachigen Seiten aus content/seo.ts. */
export function pageMetadata(page: SeoPage) {
  return async ({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> => {
    const { locale: param } = await params;
    const locale: Locale = isLocale(param) ? param : "de";
    return buildMetadata({ locale, path: `/${page}`, ...pick(seoPages[page][locale]) });
  };
}

function pick({ title, description }: { title: string; description: string }) {
  return { title, description };
}
