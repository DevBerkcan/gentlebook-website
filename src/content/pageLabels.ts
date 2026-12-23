import { blogPosts } from "@/content/blog";
import { getLandingPage } from "@/content/landingPages";
import { seoPages, type SeoPage } from "@/content/seo";

/** Linktext für einen deutschen Pfad. Wirft beim Build, wenn das Ziel nicht existiert. */
export function pageLabel(path: string): string {
  const slug = path.replace(/^\//, "");
  const landing = getLandingPage(slug);
  const label =
    blogPosts.find((post) => path === `/blog/${post.slug}`)?.title ??
    (landing && (landing.kind === "topic" ? landing.industryLabel : `Buchungssystem für ${landing.industryLabel}`)) ??
    seoPages[slug as SeoPage]?.de.title;
  if (!label) throw new Error(`Unbekannter interner Link: ${path}`);
  return label;
}
