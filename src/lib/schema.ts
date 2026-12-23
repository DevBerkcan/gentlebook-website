import { featureCatalog } from "@/content/featureCatalog";
import { getDictionary } from "@/lib/dictionaries";
import { localizedPath, type Locale } from "@/lib/locales";
import { pricing } from "@/lib/pricing";
import { SITE_URL, siteConfig } from "@/lib/siteConfig";

/**
 * Strukturierte Daten als verknüpfte Entitäten: Organisation, Website und Software
 * haben feste @ids, auf die alle Seiten verweisen. Nur belegbare Angaben, keine
 * Bewertungen, solange es keine echten gibt.
 */
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SOFTWARE_ID = `${SITE_URL}/#software`;

const absolute = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

export function siteSchema(locale: Locale) {
  const dict = getDictionary(locale);
  const sameAs = Object.values(siteConfig.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "GentleBook",
        url: SITE_URL,
        description: dict.meta.description,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/svg/gentlebook-logo-horizontal.svg` },
        parentOrganization: { "@type": "Organization", name: siteConfig.parentCompany },
        address: { "@type": "PostalAddress", addressLocality: "Wuppertal", addressCountry: "DE" },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          url: absolute(localizedPath(locale, siteConfig.routes.contact)),
          availableLanguage: ["de", "en"],
        },
        ...(sameAs.length > 0 && { sameAs }),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: "GentleBook",
        url: SITE_URL,
        inLanguage: ["de-DE", "en"],
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

export function softwareSchema(locale: Locale) {
  const dict = getDictionary(locale);
  const plans = dict.pricingSection.plans.filter((plan) => plan.id !== "trial");
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": SOFTWARE_ID,
    name: "GentleBook",
    url: SITE_URL,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: locale === "de" ? "Online-Buchungssystem" : "Online booking system",
    operatingSystem: "Web",
    inLanguage: ["de", "en"],
    description: dict.meta.description,
    publisher: { "@id": ORG_ID },
    featureList: featureCatalog.flatMap((category) => category.items.map((item) => item.title[locale])),
    offers: plans.map((plan) => ({
      "@type": "Offer",
      name: `GentleBook ${plan.name}`,
      description: plan.description,
      url: absolute(localizedPath(locale, siteConfig.routes.pricing)),
      price: pricing[plan.id].monthly,
      priceCurrency: "EUR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: pricing[plan.id].monthly,
        priceCurrency: "EUR",
        unitCode: "MON",
        billingDuration: 1,
      },
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function webPageSchema({ path, name, description, type = "WebPage", locale = "de" }: { path: string; name: string; description: string; type?: string; locale?: Locale }) {
  const url = absolute(localizedPath(locale, path));
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: locale === "de" ? "de-DE" : "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@type": "SoftwareApplication", "@id": SOFTWARE_ID, name: "GentleBook", url: SITE_URL },
  };
}
