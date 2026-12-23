import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blog";
import { landingPages } from "@/content/landingPages";
import { SITE_URL } from "@/lib/siteConfig";

// Nur indexierbare Seiten. Rechtstexte stehen auf noindex und fehlen deshalb.
const bilingualPaths = ["", "/features", "/pricing", "/industries", "/how-it-works", "/faq", "/about", "/contact", "/register", "/demo"];

// lastModified nur dort, wo es ein echtes Änderungsdatum gibt: ein pauschales
// Build-Datum macht die Angabe für Suchmaschinen wertlos.
export default function sitemap(): MetadataRoute.Sitemap {
  const bilingual = bilingualPaths.flatMap((path) => {
    const languages = { de: `${SITE_URL}${path}`, en: `${SITE_URL}/en${path}`, "x-default": `${SITE_URL}${path}` };
    return [
      { url: languages.de, alternates: { languages } },
      { url: languages.en, alternates: { languages } },
    ];
  });
  const newestPost = blogPosts.map((post) => post.updatedAt).sort().at(-1);

  return [
    ...bilingual,
    ...landingPages.map((page) => ({ url: `${SITE_URL}/${page.slug}` })),
    { url: `${SITE_URL}/blog`, lastModified: newestPost },
    ...blogPosts.map((post) => ({ url: `${SITE_URL}/blog/${post.slug}`, lastModified: post.updatedAt })),
  ];
}
