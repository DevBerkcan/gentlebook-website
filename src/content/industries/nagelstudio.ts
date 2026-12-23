import { pricing } from "@/lib/pricing";
import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";

export const nagelstudioContent: IndustryContent = {
  slug: "buchungssystem-nagelstudio",
  industryLabel: "Nagelstudios",
  metaTitle: "Buchungssystem für Nagelstudios mit Auffüll-Regel | GentleBook",
  metaDescription:
    "Auffüllen oder Neumodellage? GentleBook prüft die Frist bei der Online-Buchung, sammelt Inspirationsfotos und merkt sich Designs. 14 Tage kostenlos testen.",
  h1: "Auffüllen oder Neumodellage? Dein Kalender weiß es.",
  intro:
    "Wer nach acht Wochen „Auffüllen“ bucht, sprengt deinen Tag. GentleBook prüft das schon bei der Online-Buchung und führt Kund:innen zur richtigen Leistung.",
  answer: {
    q: "Welches Buchungssystem eignet sich für Nagelstudios?",
    a: `GentleBook ist ein Online-Buchungssystem für Nagelstudios, das Auffülltermine nur innerhalb deiner Frist zulässt und sonst auf die Neumodellage verweist. Kund:innen können Inspirationsfotos zur Buchung hochladen. Beides ist ab ${pricing.starter.monthly} € im Monat enthalten, die Design-Kartei ab dem Pro-Tarif.`,
  },
  painPoints: [
    {
      title: "Auffüllen gebucht, Neumodellage nötig",
      text: "Der Termin ist zu kurz, der Preis stimmt nicht, und die nächste Kundin wartet schon.",
    },
    {
      title: "Wunschdesign erst am Tisch",
      text: "Wenn du das Bild erst beim Termin siehst, fehlen Zeit oder Material für aufwendige Nail Art.",
    },
    {
      title: "„Wie beim letzten Mal, bitte“",
      text: "Welche Farbe, welche Form, welche Länge? Ohne Notiz beginnt die Suche in der Galerie.",
    },
    {
      title: "Folgetermine werden vergessen",
      text: "Modellagen leben vom Rhythmus. Ohne Erinnerung wird aus vier Wochen schnell eine längere Pause.",
    },
  ],
  fitHeading: "So funktioniert die Auffüll-Regel",
  fitText:
    "Du bestimmst, welche Leistung auf welche folgt und wie viele Tage dazwischen liegen dürfen. Den Rest prüft GentleBook bei jeder Buchung.",
  fitPoints: [
    "Auffüllen ist nur innerhalb deiner Frist buchbar, zum Beispiel vier Wochen",
    "Gezählt wird ab der letzten Modellage oder dem letzten Auffüllen",
    "Ist die Frist vorbei, muss eine Neumodellage gebucht werden",
    "Jede Leistung behält ihre eigene Dauer und ihren eigenen Preis",
    "Kund:innen laden nach der Buchung bis zu drei Inspirationsfotos hoch",
    "Du siehst die Bilder direkt im Termin und kannst dich vorbereiten",
  ],
  featuresHeading: "Weitere Funktionen für dein Nagelstudio",
  features: [
    {
      title: "Design-Kartei",
      text: "Technik, Farben, Form und Länge pro Kund:in speichern und beim nächsten Besuch mit einem Klick übernehmen.",
      plan: "professional",
    },
    {
      title: "Automatische Erinnerung",
      text: "Ist der empfohlene Abstand vorbei, geht eine E-Mail an alle, die zugestimmt haben.",
      plan: "professional",
    },
    {
      title: "Freunde werben Freunde",
      text: "Kund:innen teilen ihren persönlichen Link. Nach dem ersten Besuch bekommen beide deine Prämie.",
      plan: "professional",
    },
  ],
  faq: [
    {
      q: "Kann ich die Frist für das Auffüllen selbst festlegen?",
      a: "Ja. Du stellst die Zahl der Tage pro Leistung ein und bestimmst, welche Leistungen als Vorgänger zählen.",
    },
    {
      q: "Was passiert, wenn jemand zu spät auffüllen möchte?",
      a: "Die Online-Buchung für das Auffüllen wird abgelehnt, mit dem Hinweis, welche Leistung stattdessen passt.",
    },
    {
      q: "In welchem Tarif sind Auffüll-Regel und Inspirationsfotos enthalten?",
      a: "Beides ist in allen Tarifen für Nagelstudios enthalten. Die Design-Kartei gibt es ab Pro.",
    },
  ],
  ctaHeading: "Schluss mit zu kurzen Auffüll-Terminen",
  ctaText: "Richte deine Leistungen ein und teste GentleBook 14 Tage kostenlos.",
  related: ["digitale-kundenkarte", "buchungssystem-kosmetikstudio"],
};
