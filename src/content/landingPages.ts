import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";
import { friseurContent } from "@/content/industries/friseur";
import { barbershopContent } from "@/content/industries/barbershop";
import { kosmetikstudioContent } from "@/content/industries/kosmetikstudio";
import { nagelstudioContent } from "@/content/industries/nagelstudio";
import { tattoostudioContent } from "@/content/industries/tattoostudio";
import { massageContent } from "@/content/industries/massage";
import { physiotherapieContent } from "@/content/industries/physiotherapie";
import { hundefriseurContent } from "@/content/industries/hundefriseur";
import { digitaleKundenkarteContent } from "@/content/topics/digitale-kundenkarte";
import { digitaleStempelkarteContent } from "@/content/topics/digitale-stempelkarte";
import { nisvDokumentationContent } from "@/content/topics/nisv-dokumentation";

/**
 * Deutschsprachige Keyword-Landingpages. Ein Eintrag hier genügt: Route
 * (app/[locale]/[slug]), Sitemap, /industries und Footer ziehen nach.
 */
export const landingPages: IndustryContent[] = [
  friseurContent,
  barbershopContent,
  kosmetikstudioContent,
  nagelstudioContent,
  tattoostudioContent,
  massageContent,
  physiotherapieContent,
  hundefriseurContent,
  digitaleKundenkarteContent,
  digitaleStempelkarteContent,
  nisvDokumentationContent,
];

export const industryPages = landingPages.filter((page) => page.kind !== "topic");
export const topicPages = landingPages.filter((page) => page.kind === "topic");

export function getLandingPage(slug: string) {
  return landingPages.find((page) => page.slug === slug);
}
