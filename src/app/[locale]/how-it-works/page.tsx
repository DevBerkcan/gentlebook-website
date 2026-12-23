import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import HowItWorks from "@/components/sections/HowItWorks";
import BeforeAfter from "@/components/sections/BeforeAfter";
import ComparisonTable from "@/components/sections/ComparisonTable";
import ProductVideo from "@/components/sections/ProductVideo";
import FinalCta from "@/components/sections/FinalCta";
import { seoPages } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { isLocale, localizedPath, type Locale } from "@/lib/locales";
import { getDictionary } from "@/lib/dictionaries";

export const generateMetadata = pageMetadata("how-it-works");

export default async function HowItWorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "de";
  const dict = getDictionary(locale);

  return (
    <div>
      <div className="u-container pb-6 pt-32 sm:pt-40">
        <Breadcrumbs
          items={[
            { label: dict.meta.title.split(" — ")[0], href: localizedPath(locale, "/") },
            { label: dict.nav.howItWorks },
          ]}
        />
        <h1 className="font-display text-xl font-medium text-violet sm:text-2xl">
          {seoPages["how-it-works"][locale].h1}
        </h1>
      </div>
      <HowItWorks dict={dict} locale={locale} />
      <ProductVideo dict={dict} />
      <BeforeAfter dict={dict} />
      <ComparisonTable dict={dict} locale={locale} />
      <FinalCta dict={dict} locale={locale} />
    </div>
  );
}
