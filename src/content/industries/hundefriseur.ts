import { pricing } from "@/lib/pricing";
import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";

export const hundefriseurContent: IndustryContent = {
  slug: "buchungssystem-hundefriseur",
  industryLabel: "Hundefriseure",
  metaTitle: "Online-Buchungssystem für Hundefriseure | GentleBook",
  metaDescription:
    "Online-Terminbuchung für Hundesalons: Dauer je nach Fell und Größe, Kundenverwaltung mit Notizen, automatische Erinnerungen. 14 Tage kostenlos testen.",
  h1: "Online-Terminbuchung für Hundefriseure & Hundesalons",
  intro:
    "Fellart, Größe und Verhalten des Hundes entscheiden über die Termindauer. GentleBook hilft dir, das im Kalender abzubilden — und Kund:innen buchen den passenden Slot selbst.",
  answer: {
    q: "Welches Buchungssystem eignet sich für Hundefriseure?",
    a: `GentleBook ist ein Online-Buchungssystem, das auch Hundesalons nutzen können. Du legst Leistungen mit eigener Dauer und eigenem Preis an, zum Beispiel nach Größe oder Felltyp, und Kund:innen buchen freie Zeiten selbst. Bestätigungen und Erinnerungen gehen automatisch per E-Mail raus. Der Einstieg kostet ${pricing.starter.monthly} € im Monat.`,
  },
  painPoints: [
    {
      title: "Stark schwankende Termindauer",
      text: "Ein Yorkshire-Terrier braucht deutlich weniger Zeit als ein langhaariger Bernhardiner. Am Telefon wird die Dauer oft unterschätzt.",
    },
    {
      title: "Informationen zum Hund fehlen vorab",
      text: "Fellzustand, Verhalten oder besondere Bedürfnisse erfährt man häufig erst beim Termin selbst — das verzögert den Ablauf.",
    },
    {
      title: "Teure No-Shows",
      text: "Ein verpasster Termin blockiert nicht nur einen Slot, sondern oft einen langen, fest eingeplanten Zeitblock.",
    },
    {
      title: "Wartebereich mit Hund und Halter:in",
      text: "Wartezeiten sind für Tier und Mensch unangenehm — eine verlässliche Zeitplanung entlastet beide Seiten.",
    },
  ],
  fitHeading: "Warum GentleBook zu Hundesalons passt",
  fitText:
    "Du legst Leistungen mit eigener Dauer an — zum Beispiel getrennt nach Fellart oder Hundegröße — und hältst wichtige Informationen zentral in der Kundenverwaltung fest.",
  fitPoints: [
    "Leistungen mit eigener Dauer je Fellart, Größe oder Behandlungsart",
    "Notizen und Historie pro Kund:in bzw. Hund für einen reibungslosen Ablauf",
    "Automatische Erinnerungen reduzieren teure No-Shows bei langen Slots",
    "Eigene Buchungsseite mit deinem Namen und deiner URL",
    "Warteliste für beliebte Zeiten",
    "Kalender bleibt übersichtlich, auch bei mehreren Groomer:innen",
  ],
  featuresHeading: "Relevante Funktionen für Hundesalons",
  features: [
    {
      title: "Kundenverwaltung",
      text: "Historie, Notizen und Vorlieben pro Kund:in — für einen Ablauf, der sich persönlich anfühlt.",
    },
    {
      title: "Automatische E-Mails",
      text: "Bestätigung und Erinnerung reduzieren wiederkehrende Rückfragen zum Termin.",
    },
    {
      title: "No-Show-Tracking",
      text: "Erkenne, wer wiederholt nicht erscheint, und schütze deine langen, fest verplanten Zeitblöcke.",
    },
  ],
  faq: [
    {
      q: "Kann ich unterschiedliche Termindauern je nach Hundegröße anlegen?",
      a: "Ja. Du legst Leistungen mit jeweils eigener Dauer an — zum Beispiel getrennt nach Fellart oder Größe des Hundes.",
    },
    {
      q: "Kann ich mir Notizen zu einzelnen Kund:innen bzw. Hunden merken?",
      a: "Ja, über die Kundenverwaltung kannst du Notizen und Terminhistorie pro Kund:in festhalten.",
    },
    {
      q: "Reduziert GentleBook Terminausfälle?",
      a: "GentleBook verschickt automatische Bestätigungen und Erinnerungen, um Terminausfälle zu reduzieren. Eine Garantie gegen No-Shows gibt es dafür nicht.",
    },
  ],
  ctaHeading: "Bereit für einen Kalender, der zu deinem Salon passt?",
  ctaText: "Richte deine Buchungsseite ein und teste GentleBook 14 Tage kostenlos.",
};
