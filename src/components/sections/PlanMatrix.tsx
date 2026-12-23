import { Fragment } from "react";
import { Check, Minus } from "lucide-react";
import { featureCatalog, includesFeature, planOrder } from "@/content/featureCatalog";
import { planLimits, pricing } from "@/lib/pricing";
import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/locales";

/** Vollständige Tarif-Vergleichstabelle. Inhalte kommen aus featureCatalog.ts und pricing.ts. */
export default function PlanMatrix({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.planMatrix;
  const planNames = Object.fromEntries(dict.pricingSection.plans.map((plan) => [plan.id, plan.name]));
  const euro = (value: number) => (locale === "de" ? `${value} €` : `€${value}`);
  const limit = (value: number | null) => (value === null ? t.unlimited : String(value));

  const limitRows = [
    { label: t.monthly, value: (p: (typeof planOrder)[number]) => euro(pricing[p].monthly) },
    { label: t.yearly, value: (p: (typeof planOrder)[number]) => euro(pricing[p].annual) },
    { label: t.staff, value: (p: (typeof planOrder)[number]) => limit(planLimits[p].staff) },
    { label: t.services, value: (p: (typeof planOrder)[number]) => limit(planLimits[p].services) },
    { label: t.bookings, value: (p: (typeof planOrder)[number]) => limit(planLimits[p].bookings) },
  ];

  const groupHeading = (title: string) => (
    <tr>
      <th scope="colgroup" colSpan={4} className="pb-3 pt-10 text-left font-display text-xl font-medium text-ink">
        {title}
      </th>
    </tr>
  );
  const rowHeader = "border-t border-ink/10 py-3.5 pr-3 text-left text-sm font-medium text-ink sm:text-base";
  const cell = "border-t border-ink/10 px-1 py-3.5 text-center text-xs font-semibold tabular-nums text-ink sm:text-sm";

  return (
    <section id="tarifvergleich" className="pb-24 sm:pb-32" aria-labelledby="matrix-title">
      <div className="u-container">
        <h2 id="matrix-title" className="font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          {t.title}
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-mist">{t.text}</p>

        <table className="mt-10 w-full table-fixed border-separate border-spacing-0">
          <thead>
            <tr>
              <th scope="col" className="sticky top-0 z-10 w-[40%] bg-porcelain py-4 text-left text-sm font-medium text-mist sm:w-1/2">
                {t.feature}
              </th>
              {planOrder.map((plan) => (
                <th key={plan} scope="col" className="sticky top-0 z-10 bg-porcelain py-4 text-center font-display text-base font-medium text-ink sm:text-xl">
                  {planNames[plan]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groupHeading(t.limits)}
            {limitRows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className={rowHeader}>{row.label}</th>
                {planOrder.map((plan) => (
                  <td key={plan} className={cell}>{row.value(plan)}</td>
                ))}
              </tr>
            ))}
            {featureCatalog.map((category) => (
              <Fragment key={category.id}>
                {groupHeading(category.title[locale])}
                {category.items.map((item) => (
                  <tr key={item.title.de}>
                    <th scope="row" className={rowHeader}>
                      {item.title[locale]}
                      {item.industries && <span className="block text-xs font-normal text-mist">{item.industries[locale]}</span>}
                    </th>
                    {planOrder.map((plan) => {
                      const included = includesFeature(plan, item);
                      const Icon = included ? Check : Minus;
                      return (
                        <td key={plan} className={cell}>
                          <Icon className={included ? "mx-auto h-5 w-5 text-violet" : "mx-auto h-4 w-4 text-ink/30"} strokeWidth={2.5} aria-hidden="true" />
                          <span className="sr-only">{included ? t.included : t.notIncluded}</span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
        <p className="mt-6 text-xs text-mist">{t.note}</p>
      </div>
    </section>
  );
}
