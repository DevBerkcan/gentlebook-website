import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryLandingPage } from "@/components/marketing/IndustryLandingPage";
import { buildMetadata } from "@/lib/seo";
import { getLandingPage, landingPages } from "@/content/landingPages";

// Deutschsprachige Keyword-Landingpages — bewusst nur auf Deutsch, kein /en-Pendant.
export const dynamicParams = false;
export function generateStaticParams() {
  return landingPages.map((page) => ({ locale: "de", slug: page.slug }));
}

type Params = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const content = getLandingPage((await params).slug);
  if (!content) return {};
  return buildMetadata({
    locale: "de",
    path: `/${content.slug}`,
    title: content.metaTitle,
    description: content.metaDescription,
    bilingual: false,
    absolute: true,
  });
}

export default async function Page({ params }: Params) {
  const { locale, slug } = await params;
  const content = getLandingPage(slug);
  if (locale !== "de" || !content) notFound();
  return <IndustryLandingPage content={content} />;
}
