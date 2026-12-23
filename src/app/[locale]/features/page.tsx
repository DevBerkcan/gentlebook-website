import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import Features from "@/components/sections/Features";
import FeatureOverview from "@/components/sections/FeatureOverview";
import Showcase from "@/components/sections/Showcase";
import FinalCta from "@/components/sections/FinalCta";
import { seoPages } from "@/content/seo";
import { pageMetadata } from "@/lib/seo";
import { isLocale, localizedPath, type Locale } from "@/lib/locales";
import { getDictionary } from "@/lib/dictionaries";

export const generateMetadata = pageMetadata("features");

export default async function FeaturesPage({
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
            { label: dict.nav.features },
          ]}
        />
        <h1 className="font-display text-xl font-medium text-violet sm:text-2xl">
          {seoPages.features[locale].h1}
        </h1>
      </div>
      <Showcase dict={dict} />
      <Features dict={dict} />
      <FeatureOverview dict={dict} locale={locale} />
      <FinalCta dict={dict} locale={locale} />
    </div>
  );
}
