import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryLandingPage } from "@/components/marketing/IndustryLandingPage";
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
  const url = `/${content.slug}`;
  return {
    // absolute: metaTitle enthält den Markennamen bereits
    title: { absolute: content.metaTitle },
    description: content.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "de_DE",
      siteName: "GentleBook",
      title: content.metaTitle,
      description: content.metaDescription,
      url,
    },
    twitter: { card: "summary_large_image", title: content.metaTitle, description: content.metaDescription },
  };
}

export default async function Page({ params }: Params) {
  const { locale, slug } = await params;
  const content = getLandingPage(slug);
  if (locale !== "de" || !content) notFound();
  return <IndustryLandingPage content={content} />;
}
