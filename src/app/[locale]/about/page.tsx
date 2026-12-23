import Image from "next/image";
import { Minus } from "lucide-react";
import FinalCta from "@/components/sections/FinalCta";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAbout } from "@/content/about";
import { seoPages } from "@/content/seo";
import { getDictionary } from "@/lib/dictionaries";
import { isLocale, localizedPath, type Locale } from "@/lib/locales";
import { softwareSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

export const generateMetadata = pageMetadata("about");

const h2 = "font-display text-2xl font-semibold text-ink sm:text-3xl";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: param } = await params;
  const locale: Locale = isLocale(param) ? param : "de";
  const dict = getDictionary(locale);
  const about = getAbout(locale);
  const seo = seoPages.about[locale];

  return (
    <div>
      <JsonLd data={webPageSchema({ path: "/about", name: seo.title, description: seo.description, type: "AboutPage", locale })} />
      <JsonLd data={softwareSchema(locale)} />
      <div className="u-container pb-20 pt-32 sm:pt-40">
        <Breadcrumbs items={[{ label: "GentleBook", href: localizedPath(locale, "/") }, { label: dict.footer.about }]} />
        <h1 className="font-display text-[clamp(2.2rem,5.5vw,3.6rem)] font-semibold leading-tight text-ink">{seo.h1}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/80">{about.definition}</p>

        <section className="mt-16">
          <h2 className={h2}>{about.factsHeading}</h2>
          <dl className="mt-6 border-b border-ink/10">
            {about.facts.map((fact) => (
              <div key={fact.label} className="grid gap-1 border-t border-ink/10 py-4 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt className="text-sm font-semibold text-ink">{fact.label}</dt>
                <dd className="text-sm leading-relaxed text-ink/80 sm:text-base">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-16 grid gap-14 lg:grid-cols-2">
          <section>
            <h2 className={h2}>{about.audienceHeading}</h2>
            <p className="mt-5 leading-relaxed text-ink/80">{about.audience}</p>
          </section>
          <section>
            <h2 className={h2}>{about.limitsHeading}</h2>
            <p className="mt-5 leading-relaxed text-ink/80">{about.limitsIntro}</p>
            <ul className="mt-4 space-y-3">
              {about.limits.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink/80">
                  <Minus className="mt-1.5 h-4 w-4 shrink-0 text-violet" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-16">
          <h2 className={h2}>{about.teamHeading}</h2>
          <p className="mt-5 max-w-3xl leading-relaxed text-ink/80">{about.team}</p>
          <ul className="mt-8 flex flex-wrap gap-10">
            {siteConfig.team.map((member) => (
              <li key={member.name} className="flex items-center gap-4">
                <Image src={member.image} alt={member.name} width={72} height={72} className="h-[72px] w-[72px] rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-ink">{member.name}</p>
                  <p className="text-sm text-mist">{locale === "de" ? member.roleDe : member.roleEn}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <FinalCta dict={dict} locale={locale} />
    </div>
  );
}
