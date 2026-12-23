import type { Metadata } from "next";
import { isLocale, localizedPath, type Locale } from "@/lib/locales";
import { getDictionary } from "@/lib/dictionaries";
import { pricing } from "@/lib/pricing";
import { siteConfig } from "@/lib/siteConfig";
import { JsonLd } from "@/components/seo/JsonLd";
import SheetReveal from "@/components/effects/SheetReveal";
import Hero from "@/components/sections/Hero";
import Pain from "@/components/sections/Pain";
import Features from "@/components/sections/Features";
import WalletSection from "@/components/sections/WalletSection";
import Industries from "@/components/sections/Industries";
import ProductDemo from "@/components/sections/ProductDemo";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";

// Canonical/hreflang nur hier: im Layout gesetzt, würden alle Unterseiten auf die Startseite zeigen.
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: {
      canonical: localizedPath(locale === "en" ? "en" : "de"),
      languages: { de: "/", en: "/en", "x-default": "/" },
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "de";
  const dict = getDictionary(locale);

  return (
    <>
      {/* Strukturierte Daten: Software + FAQ (Featured Snippets) */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "GentleBook",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          description: dict.meta.description,
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "EUR",
            lowPrice: pricing.trial.monthly,
            highPrice: pricing.business.monthly,
            offerCount: Object.keys(pricing).length,
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: dict.faq.items.filter((item) => item.home).map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />

      <Hero dict={dict} locale={locale} />
      <Pain dict={dict} index="01" />

      <SheetReveal>
        <Features dict={dict} index="02" allHref={`${localizedPath(locale, siteConfig.routes.features)}#alle-funktionen`} />
        <WalletSection dict={dict} index="03" />
        <ProductDemo dict={dict} locale={locale} index="04" />
        <Industries dict={dict} index="05" />
        <Pricing dict={dict} locale={locale} index="06" compact />
        <Faq dict={dict} locale={locale} index="07" homeOnly />
        <FinalCta dict={dict} locale={locale} />
      </SheetReveal>
    </>
  );
}
