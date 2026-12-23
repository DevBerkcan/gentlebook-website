import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import PlanBadge from "@/components/marketing/PlanBadge";
import { featureCatalog } from "@/content/featureCatalog";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/locales";

/** Vollständige Funktionsübersicht nach Themen, mit Tarif pro Eintrag */
export default function FeatureOverview({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.featureOverview;

  return (
    <section id="alle-funktionen" className="py-24 sm:py-32" aria-labelledby="overview-title">
      <div className="u-container">
        <SectionHeading id="overview-title" eyebrow={t.eyebrow} title={t.title} text={t.text} emphasize={3} />

        <div className="mt-16 space-y-16">
          {featureCatalog.map((category) => (
            <div key={category.id} className="grid gap-6 border-t border-ink/10 pt-8 lg:grid-cols-[16rem_1fr] lg:gap-12">
              <h3 className="font-display text-2xl font-medium text-ink">{category.title[locale]}</h3>
              <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
                {category.items.map((item) => (
                  <li key={item.title.de}>
                    <h4 className="font-semibold text-ink">{item.title[locale]}</h4>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-mist">{item.text[locale]}</p>
                    <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-mist">
                      <PlanBadge plan={item.plan} labels={t} />
                      {item.industries && <span>{item.industries[locale]}</span>}
                      {locale === "de" && item.href && (
                        <Link
                          href={item.href}
                          aria-label={`${t.more}: ${item.title.de}`}
                          className="inline-flex items-center gap-1 font-semibold text-violet hover:underline"
                        >
                          {t.more}
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </Link>
                      )}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
