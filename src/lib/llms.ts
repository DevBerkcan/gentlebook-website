import { blogPosts } from "@/content/blog";
import { featureCatalog } from "@/content/featureCatalog";
import { industryPages, topicPages } from "@/content/landingPages";
import { seoPages } from "@/content/seo";
import { getAbout } from "@/content/about";
import { getDictionary } from "@/lib/dictionaries";
import { planLimits, pricing } from "@/lib/pricing";
import { SITE_URL } from "@/lib/siteConfig";

/** Inhalte für /llms.txt und /llms-full.txt, erzeugt aus denselben Quellen wie die Website. */
const dict = getDictionary("de");
const about = getAbout("de");
const plans = ["starter", "professional", "business"] as const;
const planName = Object.fromEntries(dict.pricingSection.plans.map((plan) => [plan.id, plan.name]));
const limit = (value: number | null) => value ?? "unbegrenzt";

const link = (path: string, title: string, text: string) => `- [${title}](${SITE_URL}${path}): ${text}`;

function intro() {
  return [
    "# GentleBook",
    "",
    `> ${about.definition}`,
    "",
    "## Fakten",
    "",
    ...about.facts.map((fact) => `- ${fact.label}: ${fact.value}`),
    "",
    "## Preise",
    "",
    ...plans.map(
      (id) =>
        `- ${planName[id]}: ${pricing[id].monthly} € pro Monat oder ${pricing[id].annual} € pro Jahr. Mitarbeiter: ${limit(planLimits[id].staff)}, Leistungen: ${limit(planLimits[id].services)}, Buchungen pro Monat: ${limit(planLimits[id].bookings)}.`,
    ),
    "",
    "## Was GentleBook nicht macht",
    "",
    ...about.limits.map((item) => `- ${item}`),
  ];
}

export function llmsTxt() {
  return [
    ...intro(),
    "",
    "## Wichtige Seiten",
    "",
    ...(["features", "pricing", "how-it-works", "faq", "about"] as const).map((page) =>
      link(`/${page}`, seoPages[page].de.title, seoPages[page].de.description),
    ),
    "",
    "## Branchen",
    "",
    ...industryPages.map((page) => link(`/${page.slug}`, `Buchungssystem für ${page.industryLabel}`, page.metaDescription)),
    "",
    "## Funktionen im Detail",
    "",
    ...topicPages.map((page) => link(`/${page.slug}`, page.industryLabel, page.metaDescription)),
    "",
    "## Ratgeber",
    "",
    ...blogPosts.map((post) => link(`/blog/${post.slug}`, post.title, post.metaDescription)),
    "",
    "## Optional",
    "",
    link("/llms-full.txt", "Ausführliche Fassung", "Alle Funktionen mit Tarif, Branchenantworten und FAQ in einer Datei"),
    "",
  ].join("\n");
}

export function llmsFullTxt() {
  return [
    ...intro(),
    "",
    "## Funktionen",
    ...featureCatalog.flatMap((category) => [
      "",
      `### ${category.title.de}`,
      "",
      ...category.items.map(
        (item) =>
          `- ${item.title.de} (${item.plan === "starter" ? "alle Tarife" : item.plan === "professional" ? "ab Pro" : "nur Agency"}${item.industries ? `, ${item.industries.de}` : ""}): ${item.text.de}`,
      ),
    ]),
    "",
    "## Antworten nach Branche und Thema",
    ...[...industryPages, ...topicPages].flatMap((page) => [
      "",
      `### ${page.answer.q}`,
      "",
      page.answer.a,
      "",
      ...page.faq.map((item) => `- ${item.q} ${item.a}`),
      "",
      `Quelle: ${SITE_URL}/${page.slug}`,
    ]),
    "",
    "## Häufige Fragen",
    ...dict.faq.items.flatMap((item) => ["", `### ${item.q}`, "", item.a]),
    "",
    "## Ratgeber",
    ...blogPosts.flatMap((post) => ["", `### ${post.title}`, "", post.directAnswer, "", `Quelle: ${SITE_URL}/blog/${post.slug}`]),
    "",
  ].join("\n");
}
