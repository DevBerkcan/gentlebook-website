import type { Locale } from "@/lib/locales";
import { pricing } from "@/lib/pricing";

/**
 * Suchtitel, Beschreibungen und H1 der zweisprachigen Marketingseiten.
 * Titel ohne „| GentleBook“ (hängt das Layout an), Richtwert: höchstens 47 Zeichen.
 */
type SeoText = { title: string; description: string; h1?: string };
export type SeoPage = "features" | "pricing" | "industries" | "how-it-works" | "faq" | "contact" | "demo" | "register" | "about" | "blog";

const from = pricing.starter.monthly;

export const seoPages: Record<SeoPage, Record<Locale, SeoText>> = {
  features: {
    de: {
      title: "Funktionen: Studio-Software mit Online-Buchung",
      description: "Alle Funktionen von GentleBook: Online-Buchung, Mitarbeiter- und Raumplanung, Kundenakte, Wallet-Kundenkarte, NiSV-Dokumentation. Mit Angabe, welcher Tarif was enthält.",
      h1: "Alle Funktionen der Studio-Software GentleBook",
    },
    en: {
      title: "Features: studio software with online booking",
      description: "Every GentleBook feature: online booking, staff and room scheduling, client records, wallet cards and more, including which plan contains what.",
      h1: "All features of the GentleBook studio software",
    },
  },
  pricing: {
    de: {
      title: `Preise: Online-Buchungssystem ab ${from} € im Monat`,
      description: `Starter ${pricing.starter.monthly} €, Pro ${pricing.professional.monthly} €, Agency ${pricing.business.monthly} € im Monat. Keine Provision, keine Einrichtungsgebühr. Alle Tarife im Vergleich, 14 Tage kostenlos testen.`,
      h1: `Preise für das Online-Buchungssystem GentleBook`,
    },
    en: {
      title: `Pricing: online booking system from €${from}`,
      description: `Starter €${pricing.starter.monthly}, Pro €${pricing.professional.monthly}, Agency €${pricing.business.monthly} per month. No commission, no setup fee. Compare all plans and try GentleBook free for 14 days.`,
      h1: "Pricing for the GentleBook online booking system",
    },
  },
  industries: {
    de: {
      title: "Buchungssystem für Salons, Studios und Praxen",
      description: "Das Online-Buchungssystem für Friseure, Barbershops, Kosmetik-, Nagel-, Tattoo- und Massagestudios, Physiotherapie und Hundefriseure, mit Funktionen für jede Branche.",
      h1: "Online-Buchungssystem nach Branche",
    },
    en: {
      title: "Booking system for salons, studios and practices",
      description: "Online booking for hair salons, barbershops, beauty, nail, tattoo and massage studios, physiotherapy practices and dog groomers, with features for each industry.",
      h1: "Online booking system by industry",
    },
  },
  "how-it-works": {
    de: {
      title: "Online-Terminbuchung einrichten: so geht's",
      description: "In drei Schritten zur Online-Terminbuchung: Leistungen und Team anlegen, Buchungsseite teilen, Termine automatisch verwalten. Mit Video und Vergleich.",
      h1: "So funktioniert die Online-Terminbuchung mit GentleBook",
    },
    en: {
      title: "How to set up online appointment booking",
      description: "Online booking in three steps: add services and staff, share your booking page, manage appointments automatically. With video and comparison.",
      h1: "How online booking works with GentleBook",
    },
  },
  faq: {
    de: {
      title: "FAQ zum Online-Buchungssystem GentleBook",
      description: "Antworten zu Kosten, Provision, Einrichtung, Datenschutz, Kündigung und Testphase des Online-Buchungssystems GentleBook.",
      h1: "Häufige Fragen zum Online-Buchungssystem GentleBook",
    },
    en: {
      title: "FAQ about the GentleBook booking system",
      description: "Answers about cost, commission, setup, data protection, cancellation and the free trial of the GentleBook online booking system.",
      h1: "Frequently asked questions about GentleBook",
    },
  },
  contact: {
    de: { title: "Kontakt und Beratung", description: "Fragen zu GentleBook, der Studio-Software mit Online-Terminbuchung? Schreib uns und bekomme persönliche Unterstützung bei Auswahl und Einrichtung." },
    en: { title: "Contact and advice", description: "Questions about GentleBook, the studio software with online booking? Write to us and get personal help with choosing a plan and setup." },
  },
  demo: {
    de: { title: "Persönliche Demo der Studio-Software buchen", description: "Lerne GentleBook in einem kurzen persönlichen Gespräch kennen: Kalender, Buchungsseite, Kundenkarte und die Funktionen für deine Branche." },
    en: { title: "Book a personal demo of the studio software", description: "Get to know GentleBook in a short personal conversation: calendar, booking page, client card and the features for your industry." },
  },
  register: {
    de: { title: "Buchungssystem 14 Tage kostenlos testen", description: "GentleBook 14 Tage kostenlos testen, ohne Kreditkarte und ohne automatische Verlängerung. Testzugang anfragen, wir richten ihn persönlich mit dir ein." },
    en: { title: "Try the booking system free for 14 days", description: "Try GentleBook free for 14 days, no credit card and no automatic renewal. Request access and we set it up with you personally." },
  },
  about: {
    de: {
      title: "Über GentleBook: Was ist das?",
      description: `GentleBook ist eine Studio-Software mit Online-Terminbuchung aus Wuppertal. Fakten zu Funktionen, Branchen, Preisen ab ${from} € und zum Team auf einen Blick.`,
      h1: "Was ist GentleBook?",
    },
    en: {
      title: "About GentleBook: what is it?",
      description: `GentleBook is studio software with online booking, made in Wuppertal, Germany. Key facts on features, industries, pricing from €${from} and the team.`,
      h1: "What is GentleBook?",
    },
  },
  blog: {
    de: { title: "Ratgeber: Online-Terminbuchung im Studio", description: "Praxisnahe Ratgeber für Salons und Studios: Kosten von Buchungssystemen, Provision, No-Shows, Buchungslink für Instagram und Google." },
    en: { title: "Guides", description: "Guides on online appointment booking for salons and studios (in German)." },
  },
};
