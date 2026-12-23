import { pricing } from "@/lib/pricing";
import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";

export const friseurContent: IndustryContent = {
  slug: "buchungssystem-friseur",
  industryLabel: "Friseursalons",
  metaTitle: "Online-Buchungssystem für Friseure & Salons | GentleBook",
  metaDescription:
    "Online-Terminbuchung für Friseursalons: Preis und Dauer nach Haarlänge, Farbrezepturen, eigene Kalender pro Stylist:in und Kundenrückgewinnung. 14 Tage kostenlos testen.",
  h1: "Online-Terminbuchung für Friseursalons",
  intro:
    "Ob Waschen-Schneiden-Föhnen oder mehrstündige Balayage: Mit GentleBook buchen deine Kund:innen den passenden Termin bei der richtigen Person selbst — auch abends und am Wochenende.",
  answer: {
    q: "Welches Buchungssystem eignet sich für Friseure?",
    a: `GentleBook ist ein Online-Buchungssystem für Friseursalons ab ${pricing.starter.monthly} € im Monat. Kund:innen wählen Leistung, Haarlänge, Stylist:in und Uhrzeit selbst, Preis und Dauer passen sich an die Haarlänge an. Ab dem Pro-Tarif kommen Farbrezepturen und automatische Kundenrückgewinnung dazu. Eine Provision pro Buchung gibt es nicht.`,
  },
  painPoints: [
    {
      title: "Behandlungen mit sehr unterschiedlicher Dauer",
      text: "Ein Herrenschnitt dauert 20 Minuten, eine Balayage mehrere Stunden. Am Telefon passiert es leicht, dass zu wenig Zeit eingeplant wird — der Tag gerät aus dem Takt.",
    },
    {
      title: "Mehrere Stylist:innen, mehrere Kalender",
      text: "Wer wann Zeit hat, weiß oft nur eine Person im Kopf. Anrufe während der Behandlung unterbrechen die Arbeit am Kunden.",
    },
    {
      title: "„Welche Farbe hatten wir letztes Mal?“",
      text: "Die Rezeptur steht auf einem Zettel oder im Kopf der Kollegin, die heute frei hat.",
    },
    {
      title: "Farb- und Ausfalltermine",
      text: "Kurzfristige Absagen bei langen Farbterminen sind besonders teuer, weil sich der Slot schwer nachbesetzen lässt.",
    },
  ],
  fitHeading: "Warum GentleBook zu Friseursalons passt",
  fitText:
    "GentleBook bildet genau die Struktur ab, die im Salon-Alltag zählt: unterschiedliche Behandlungsdauern, mehrere Kalender und eine Buchungsseite, die aussieht wie euer Salon.",
  fitPoints: [
    "Preis und Dauer nach Haarlänge: Kund:innen wählen kurz, mittel oder lang",
    "Eigener Kalender pro Stylist:in mit Arbeitszeiten und Pausen",
    "Warteliste: wird ein Termin frei, rückt automatisch nach",
    "Eigene Buchungsseite mit eurem Namen, euren Farben, eurer URL",
    "Spontane Besuche lassen sich manuell eintragen, der Kalender bleibt konsistent",
    "Automatische Bestätigungen und Erinnerungen gegen kurzfristige Absagen",
  ],
  featuresHeading: "Relevante Funktionen für Friseursalons",
  features: [
    {
      title: "Preise nach Haarlänge",
      text: "Pro Leistung eigene Preise und Zeiten für kurze, mittellange und lange Haare. So passt der Slot von Anfang an.",
      plan: "starter",
    },
    {
      title: "Farbrezepturen",
      text: "Nuancen, Mengen, Oxidant und Einwirkzeit speichern und beim nächsten Termin übernehmen.",
      plan: "professional",
    },
    {
      title: "Automatische Kundenrückgewinnung",
      text: "Ist der empfohlene Abstand vorbei, geht eine Erinnerung an alle, die zugestimmt haben.",
      plan: "professional",
    },
  ],
  faq: [
    {
      q: "Kann ich für jede Behandlung eine andere Dauer hinterlegen?",
      a: "Ja. Jede Leistung bekommt ihre eigene Dauer und ihren eigenen Preis. Auf Wunsch unterscheidest du zusätzlich nach kurzen, mittellangen und langen Haaren.",
    },
    {
      q: "Können Kund:innen einen bestimmten Stylisten wählen?",
      a: "Ja. Bei der Buchung wählen Kund:innen Leistung, Zeit und optional ein bestimmtes Teammitglied.",
    },
    {
      q: "Funktioniert GentleBook auch mit spontanen Walk-ins?",
      a: "Ja. Spontane Kund:innen trägst du manuell ein, der Kalender zeigt Online-Buchungen und Walk-ins gemeinsam.",
    },
  ],
  ctaHeading: "Bereit für weniger Telefon-Chaos im Salon?",
  ctaText: "Richte deine Buchungsseite ein und teste GentleBook 14 Tage kostenlos.",
  related: ["buchungssystem-barbershop", "digitale-kundenkarte"],
};
