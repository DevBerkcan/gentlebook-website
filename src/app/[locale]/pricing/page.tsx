import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import Pricing from "@/components/sections/Pricing";
import PlanMatrix from "@/components/sections/PlanMatrix";
import SocialProof from "@/components/sections/SocialProof";
import FinalCta from "@/components/sections/FinalCta";
import { seoPages } from "@/content/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { softwareSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { isLocale, localizedPath, type Locale } from "@/lib/locales";
import { getDictionary } from "@/lib/dictionaries";

export const generateMetadata = pageMetadata("pricing");

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  const locale: Locale = isLocale(localeParam) ? localeParam : "de";
  const dict = getDictionary(locale);

  return (
    <div>
      <JsonLd data={softwareSchema(locale)} />
      <div className="u-container pb-6 pt-32 sm:pt-40">
        <Breadcrumbs
          items={[
            { label: dict.meta.title.split(" — ")[0], href: localizedPath(locale, "/") },
            { label: dict.nav.pricing },
          ]}
        />
        <h1 className="font-display text-xl font-medium text-violet sm:text-2xl">
          {seoPages.pricing[locale].h1}
        </h1>
      </div>
      <Pricing dict={dict} locale={locale} />
      <PlanMatrix dict={dict} locale={locale} />
      <SocialProof dict={dict} />
      <FinalCta dict={dict} locale={locale} />
    </div>
  );
}
