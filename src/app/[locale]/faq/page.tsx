import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import Faq from "@/components/sections/Faq";
import ObjectionSection from "@/components/sections/ObjectionSection";
import FinalCta from "@/components/sections/FinalCta";
import { seoPages } from "@/content/seo";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { isLocale, localizedPath, type Locale } from "@/lib/locales";
import { getDictionary } from "@/lib/dictionaries";

export const generateMetadata = pageMetadata("faq");

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "de";
  const dict = getDictionary(locale);

  return (
    <div>
      <JsonLd data={faqSchema(dict.faq.items)} />
      <div className="u-container pb-6 pt-32 sm:pt-40">
        <Breadcrumbs
          items={[
            { label: dict.meta.title.split(" — ")[0], href: localizedPath(locale, "/") },
            { label: dict.nav.faq },
          ]}
        />
        <h1 className="font-display text-xl font-medium text-violet sm:text-2xl">
          {seoPages.faq[locale].h1}
        </h1>
      </div>
      <Faq dict={dict} locale={locale} />
      <ObjectionSection dict={dict} />
      <FinalCta dict={dict} locale={locale} />
    </div>
  );
}
