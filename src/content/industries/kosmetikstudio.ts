import { pricing } from "@/lib/pricing";
import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";

export const kosmetikstudioContent: IndustryContent = {
  slug: "buchungssystem-kosmetikstudio",
  industryLabel: "Kosmetik- & Beautystudios",
  metaTitle: "Online-Buchungssystem für Kosmetikstudios | GentleBook",
  metaDescription:
    "Studio-Software für Kosmetik- und Beautystudios: Online-Buchung, Behandlungspakete, NiSV-Dokumentation und digitale Anamnesebögen. 14 Tage kostenlos testen.",
  h1: "Online-Terminbuchung für Kosmetik- & Beautystudios",
  intro:
    "Erstberatung, Behandlung, Folgetermin: GentleBook begleitet den ganzen Ablauf, von der Online-Buchung über die Anamnese bis zum Behandlungsprotokoll.",
  answer: {
    q: "Welche Software eignet sich für Kosmetikstudios?",
    a: `GentleBook ist eine Studio-Software für Kosmetikstudios mit Online-Buchung, Mindestabstand zwischen Behandlungen, Gesundheitsfragen und Raumplanung ab ${pricing.starter.monthly} € im Monat. Behandlungspakete und NiSV-Dokumentation gibt es ab dem Pro-Tarif, digitale Anamnesebögen im Agency-Tarif.`,
  },
  painPoints: [
    {
      title: "Behandlungen mit mehreren Folgeterminen",
      text: "Viele Behandlungen bauen aufeinander auf. Den Überblick über Serien und Wiedervorlagen manuell zu behalten kostet Zeit.",
    },
    {
      title: "Erstberatung vs. Behandlungstermin",
      text: "Neue Kund:innen brauchen oft ein anderes Zeitfenster als Stammkund:innen mit bekannter Behandlung.",
    },
    {
      title: "Beliebte Behandler:innen sind schnell ausgebucht",
      text: "Ohne Warteliste gehen kurzfristig frei werdende Slots häufig ungenutzt verloren.",
    },
    {
      title: "Vorbereitung braucht Vorlaufzeit",
      text: "Manche Behandlungen erfordern Vorbereitung oder bestimmte Abstände zueinander — das lässt sich am Telefon leicht durcheinanderbringen.",
    },
  ],
  fitHeading: "Warum GentleBook zu Kosmetik- & Beautystudios passt",
  fitText:
    "Kosmetikbehandlungen brauchen mehr als eine Uhrzeit: den richtigen Abstand, einen freien Raum und eine saubere Dokumentation.",
  fitPoints: [
    "Mindestabstand zwischen Behandlungen, zum Beispiel 28 Tage bei Laser",
    "Gesundheitsfragen vor der Buchung, mit Rücksprache statt Termin bei einem Ja",
    "Räume und Geräte werden mitgeplant",
    "Warteliste für ausgebuchte Behandler:innen",
    "Automatische Pflegehinweise nach der Behandlung",
    "Kundenakte mit Besuchshistorie und Notiz pro Termin",
  ],
  featuresHeading: "Relevante Funktionen für Kosmetikstudios",
  features: [
    {
      title: "NiSV-Dokumentation",
      text: "Fachkunde, Gerätebuch, Beratungs- und Behandlungsprotokolle für Laser, IPL, HF, Ultraschall und EMS.",
      plan: "professional",
    },
    {
      title: "Behandlungspakete",
      text: "Offene Sitzungen pro Kund:in und eine Liste aller Folgetermine, die noch fehlen.",
      plan: "professional",
    },
    {
      title: "Digitale Anamnesebögen",
      text: "Kund:innen füllen den Bogen vor dem Termin online aus. Vorlagen sind vorhanden.",
      plan: "business",
    },
  ],
  faq: [
    {
      q: "Kann ich Behandlungen mit Folgeterminen abbilden?",
      a: "Ja. Ab dem Pro-Tarif legst du Behandlungspakete an, zum Beispiel sechs Laser-Sitzungen. GentleBook zählt die offenen Sitzungen und zeigt dir, wem noch ein Folgetermin fehlt.",
    },
    {
      q: "Kann ich mir Notizen zu Kund:innen und Behandlungen merken?",
      a: "Ja, über die Kundenverwaltung kannst du Historie, Notizen und Vorlieben pro Kund:in festhalten.",
    },
    {
      q: "Können Kund:innen bei einer bestimmten Behandlerin buchen?",
      a: "Ja. Bei der Buchung wählen Kund:innen Leistung, Zeit und optional ein bestimmtes Teammitglied.",
    },
  ],
  ctaHeading: "Bereit für einen Kalender, der zu deinem Studio passt?",
  ctaText: "Richte deine Buchungsseite ein und teste GentleBook 14 Tage kostenlos.",
  related: ["nisv-dokumentation", "digitale-kundenkarte"],
};
