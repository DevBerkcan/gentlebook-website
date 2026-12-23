import { kostenGuide } from "./was-kostet-ein-online-buchungssystem";
import { provisionGuide } from "./buchungssystem-mit-oder-ohne-provision";
import { noShowGuide } from "./no-shows-reduzieren";
import { buchungslinkGuide } from "./buchungslink-instagram-google-einrichten";
import { onlineBuchungssystemGuide } from "./online-buchungssystem-funktionen-vorteile-auswahl";
import { terminbuchungDigitalisierenGuide } from "./terminbuchung-digitalisieren-anleitung";
import type { BlogPost } from "./types";

export const blogPosts: BlogPost[] = [
  kostenGuide,
  provisionGuide,
  noShowGuide,
  buchungslinkGuide,
  onlineBuchungssystemGuide,
  terminbuchungDigitalisierenGuide,
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export type { BlogPost };
