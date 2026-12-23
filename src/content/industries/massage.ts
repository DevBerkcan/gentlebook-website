import { pricing } from "@/lib/pricing";
import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";

export const massageContent: IndustryContent = {
  slug: "buchungssystem-massage",
  industryLabel: "Massagestudios",
  metaTitle: "Buchungssystem für Massagestudios mit Raumplanung | GentleBook",
  metaDescription:
    "Räume, Liegen und Therapeut:innen gemeinsam planen: GentleBook zeigt online nur Zeiten, die wirklich frei sind, auch bei Partnermassagen. 14 Tage kostenlos testen.",
  h1: "Freie Zeit, freier Raum, freie Liege",
  intro:
    "Eine Therapeutin hat Zeit, aber alle Räume sind belegt? GentleBook plant Team und Räume zusammen und zeigt online nur Termine, die auch wirklich stattfinden können.",
  answer: {
    q: "Welches Buchungssystem eignet sich für Massagestudios?",
    a: `GentleBook plant Therapeut:innen, Räume und Liegen gemeinsam und zeigt online nur Zeiten, die wirklich frei sind. Bei Partnermassagen wird die zweite Person automatisch eingeplant. Raumplanung und Partnermassage sind ab ${pricing.starter.monthly} € im Monat enthalten.`,
  },
  painPoints: [
    {
      title: "Zwei Termine, ein Raum",
      text: "Der Kalender sieht gut aus, bis zwei Kund:innen gleichzeitig vor derselben Tür stehen.",
    },
    {
      title: "Partnermassagen als Puzzle",
      text: "Zwei Personen, zwei Liegen, ein Raum und zwei freie Kolleg:innen: Das findet am Telefon kaum jemand auf Anhieb.",
    },
    {
      title: "Keine Luft zwischen den Terminen",
      text: "Lüften, Liege neu beziehen, kurz durchatmen. Ohne Puffer startet jede Massage verspätet.",
    },
    {
      title: "Anrufe stören die Ruhe",
      text: "Während der Behandlung geht niemand ans Telefon, und verpasste Anrufe sind oft verpasste Buchungen.",
    },
  ],
  fitHeading: "So plant GentleBook deine Räume mit",
  fitText: "Du legst Räume und Liegen einmal an und ordnest sie deinen Leistungen zu. Danach läuft die Zuteilung automatisch.",
  fitPoints: [
    "Ein Termin ist nur buchbar, wenn auch ein passender Raum frei ist",
    "Der freie Raum wird bei der Buchung automatisch zugeteilt",
    "Pufferzeiten zählen für den Raum mit",
    "Partnermassage: Die zweite Therapeutin oder der zweite Therapeut wird automatisch eingeplant",
    "Beide Personen sind für die Dauer im Kalender belegt",
    "Die Regeln gelten online und bei Terminen, die du selbst einträgst",
  ],
  featuresHeading: "Weitere Funktionen für dein Massagestudio",
  features: [
    {
      title: "Freunde werben Freunde",
      text: "Zufriedene Kund:innen teilen ihren Link. Nach dem ersten Besuch bekommen beide deine Prämie.",
      plan: "professional",
    },
    {
      title: "Digitale Gutscheine",
      text: "Wertgutscheine und 10er-Karten mit Restguthaben, als PDF oder für die Wallet.",
      plan: "business",
    },
    {
      title: "Digitale Anamnesebögen",
      text: "Beschwerden und Vorerkrankungen sind schon vor dem Termin bekannt.",
      plan: "business",
    },
  ],
  faq: [
    {
      q: "Kann eine Leistung in mehreren Räumen stattfinden?",
      a: "Ja. Du ordnest einer Leistung alle passenden Räume oder Liegen zu. GentleBook nimmt einen, der zur gewünschten Zeit frei ist.",
    },
    {
      q: "Können Paare eine Partnermassage online buchen?",
      a: "Ja. Ein Termin wird nur angeboten, wenn zwei passende Teammitglieder gleichzeitig frei sind.",
    },
    {
      q: "In welchem Tarif ist die Raumplanung enthalten?",
      a: "Raumplanung und Partnermassage sind in allen Tarifen für Massagestudios enthalten.",
    },
    {
      q: "Können Kund:innen Gutscheine online bei mir kaufen?",
      a: "Nein. GentleBook wickelt keine Zahlungen ab. Du verkaufst den Gutschein selbst und stellst ihn danach in GentleBook aus. Das Restguthaben wird dort verwaltet.",
    },
  ],
  ctaHeading: "Plane Räume und Team endlich zusammen",
  ctaText: "Lege deine Räume an und teste GentleBook 14 Tage kostenlos.",
  related: ["buchungssystem-physiotherapie", "digitale-kundenkarte"],
};
