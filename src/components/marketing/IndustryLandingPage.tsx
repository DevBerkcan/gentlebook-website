import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import PlanBadge from "@/components/marketing/PlanBadge";
import WalletCard from "@/components/marketing/WalletCard";
import Button from "@/components/ui/Button";
import type { MinPlan } from "@/content/featureCatalog";
import { getLandingPage } from "@/content/landingPages";
import { getDictionary } from "@/lib/dictionaries";
import { faqSchema, webPageSchema } from "@/lib/schema";
import { siteConfig, SITE_URL } from "@/lib/siteConfig";

export type IndustryContent = {
  /** "topic" = Funktionsseite (z. B. Kundenkarte), sonst Branchenseite */
  kind?: "industry" | "topic";
  slug: string;
  industryLabel: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Direkte, für sich verständliche Antwort auf die wichtigste Suchfrage (AEO/GEO) */
  answer: { q: string; a: string };
  /** Überschriften nur bei Funktionsseiten nötig, sonst aus industryLabel gebildet */
  painHeading?: string;
  painPoints: { title: string; text: string }[];
  fitHeading: string;
  fitText: string;
  fitPoints: string[];
  featuresHeading: string;
  features: { title: string; text: string; plan?: MinPlan }[];
  faqHeading?: string;
  faq: { q: string; a: string }[];
  ctaHeading: string;
  ctaText: string;
  notice?: string;
  showWalletCard?: boolean;
  /** Slugs verwandter Landingpages */
  related?: string[];
};

export function IndustryLandingPage({ content }: { content: IndustryContent }) {
  const dict = getDictionary("de");
  const isTopic = content.kind === "topic";
  const parent = isTopic
    ? { href: siteConfig.routes.features, label: dict.nav.features, back: "Alle Funktionen" }
    : { href: siteConfig.routes.industries, label: dict.nav.industries, back: "Alle Branchen" };
  const related = (content.related ?? []).flatMap((slug) => getLandingPage(slug) ?? []);

  return (
    <div className="pb-24 pt-32 sm:pt-40">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "GentleBook", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: parent.label, item: `${SITE_URL}${parent.href}` },
            { "@type": "ListItem", position: 3, name: content.industryLabel },
          ],
        }}
      />
      <JsonLd data={faqSchema([content.answer, ...content.faq])} />
      <JsonLd data={webPageSchema({ path: `/${content.slug}`, name: content.h1, description: content.metaDescription })} />

      <div className="u-container">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-mist">
            <li className="flex items-center gap-1.5">
              <Link href="/" className="transition-colors hover:text-ink">
                GentleBook
              </Link>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <Link href={parent.href} className="transition-colors hover:text-ink">
                {parent.label}
              </Link>
            </li>
            <li className="flex items-center gap-1.5">
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-ink/70">
                {content.industryLabel}
              </span>
            </li>
          </ol>
        </nav>

        <Link
          href={parent.href}
          className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {parent.back}
        </Link>

        <div className={content.showWalletCard ? "grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16" : undefined}>
          <div>
        <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-gradient-soft px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-violet">
          {isTopic ? content.industryLabel : `Online-Buchungssystem für ${content.industryLabel}`}
        </span>
        <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,5vw,3.2rem)] font-semibold leading-tight text-ink">
          {content.h1}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">{content.intro}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button href={siteConfig.routes.register} size="lg">
            14 Tage kostenlos testen
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button href={siteConfig.routes.demo} variant="outline" size="lg">
            Persönliche Demo buchen
          </Button>
        </div>
          </div>
          {content.showWalletCard && <WalletCard card={dict.wallet.card} />}
        </div>
      </div>

      {/* Direkte Antwort auf die Suchfrage */}
      <section className="u-container mt-16">
        <div className="rounded-3xl border border-violet/20 bg-brand-gradient-soft p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">{content.answer.q}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink/80">{content.answer.a}</p>
        </div>
      </section>

      {/* Branchenspezifische Herausforderungen */}
      <div className="u-container mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
          {content.painHeading ?? `Typische Herausforderungen bei ${content.industryLabel}`}
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {content.painPoints.map((point) => (
            <div key={point.title} className="rounded-3xl border border-ink/5 bg-white p-6 shadow-soft">
              <h3 className="text-base font-semibold text-ink">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{point.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Warum GentleBook passt */}
      <div className="mt-16 bg-lavender/40 py-16">
        <div className="u-container">
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            {content.fitHeading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist">{content.fitText}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {content.fitPoints.map((point) => (
              <li key={point} className="flex items-start gap-2.5 rounded-2xl bg-white p-4 text-sm text-ink/80 shadow-soft">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Relevante Funktionen */}
      <div className="u-container mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
          {content.featuresHeading}
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {content.features.map((f) => (
            <div key={f.title} className="rounded-3xl border border-ink/5 bg-white p-6 shadow-soft">
              <h3 className="text-base font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{f.text}</p>
              {f.plan && <PlanBadge plan={f.plan} labels={dict.featureOverview} className="mt-4" />}
            </div>
          ))}
        </div>
      </div>

      {/* Branchen-FAQ */}
      <div className="u-container mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
          {content.faqHeading ?? `Häufige Fragen von ${content.industryLabel}`}
        </h2>
        <div className="mt-8 space-y-4">
          {content.faq.map((item) => (
            <div key={item.q} className="rounded-3xl border border-ink/5 bg-white p-6 shadow-soft">
              <h3 className="text-base font-semibold text-ink">{item.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Verwandte Seiten */}
      {related.length > 0 && (
        <nav aria-label="Verwandte Themen" className="u-container mt-16">
          <h2 className="font-display text-xl font-semibold text-ink">Das könnte dich auch interessieren</h2>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {related.map((page) => (
              <li key={page.slug}>
                <Link href={`/${page.slug}`} className="inline-flex items-center gap-2 font-medium text-violet hover:underline">
                  {page.kind === "topic" ? page.industryLabel : `Buchungssystem für ${page.industryLabel}`}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* CTA */}
      <div className="u-container mt-16">
        <div className="relative overflow-hidden rounded-4xl bg-brand-gradient px-6 py-14 text-center text-white sm:px-12">
          <h2 className="font-display text-2xl font-semibold sm:text-3xl">{content.ctaHeading}</h2>
          <p className="mx-auto mt-4 max-w-xl text-white/85">{content.ctaText}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href={siteConfig.routes.register} size="lg" className="bg-white !text-ink hover:bg-lavender" variant="ghost">
              14 Tage kostenlos testen
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        {content.notice && <p className="mt-6 text-xs text-mist">{content.notice}</p>}
      </div>
    </div>
  );
}
