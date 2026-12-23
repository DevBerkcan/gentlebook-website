import type { Locale } from "@/lib/locales";
import { pricing } from "@/lib/pricing";

/** Faktenblatt zur Marke: Quelle für /about und /llms.txt. Nur belegbare Angaben. */
type About = {
  definition: string;
  factsHeading: string;
  facts: { label: string; value: string }[];
  audienceHeading: string;
  audience: string;
  limitsHeading: string;
  limitsIntro: string;
  limits: string[];
  teamHeading: string;
  team: string;
};

const about: Record<Locale, About> = {
  de: {
    definition:
      `GentleBook ist eine webbasierte Studio-Software mit Online-Terminbuchung für Salons, Studios und Praxen. Kund:innen buchen rund um die Uhr selbst, während das Studio Kalender, Team, Räume und Kundendaten an einem Ort verwaltet. GentleBook kostet ab ${pricing.starter.monthly} € im Monat und nimmt keine Provision auf Buchungen.`,
    factsHeading: "GentleBook auf einen Blick",
    facts: [
      { label: "Produktart", value: "Online-Buchungssystem und Studio-Software (SaaS, läuft im Browser)" },
      { label: "Für wen", value: "Friseure, Barbershops, Kosmetik-, Nagel-, Tattoo- und Massagestudios, Physiotherapie, Hundefriseure und andere Betriebe mit Terminen" },
      { label: "Preis", value: `Starter ${pricing.starter.monthly} €, Pro ${pricing.professional.monthly} €, Agency ${pricing.business.monthly} € pro Monat` },
      { label: "Provision", value: "Keine Provision pro Buchung" },
      { label: "Einrichtungsgebühr", value: "Keine" },
      { label: "Testphase", value: "14 Tage kostenlos, ohne Kreditkarte, endet automatisch ohne Abo" },
      { label: "Kündigung", value: "Jederzeit zum Ende des bezahlten Monats oder Jahres" },
      { label: "Digitale Kundenkarte", value: "Für Apple Wallet und Google Wallet, in allen Tarifen" },
      { label: "Sprachen der Website", value: "Deutsch und Englisch" },
      { label: "Sitz", value: "Wuppertal, Deutschland" },
      { label: "Unternehmen", value: "Eine Software der GentleGroup" },
    ],
    audienceHeading: "Für welche Betriebe ist GentleBook gedacht?",
    audience:
      "GentleBook richtet sich an Betriebe, die Termine vergeben: vom Ein-Personen-Studio bis zum Team mit mehreren Standorten. Je nach Branche kommen eigene Funktionen dazu, zum Beispiel eine Walk-in-Warteschlange für Barbershops, die Auffüll-Regel für Nagelstudios oder die NiSV-Dokumentation für Kosmetikstudios.",
    limitsHeading: "Was GentleBook nicht macht",
    limitsIntro: "Damit du vor dem Test weißt, woran du bist:",
    limits: [
      "GentleBook ist kein Marktplatz: Es gibt kein Verzeichnis, in dem dein Studio neben anderen gelistet wird.",
      "GentleBook wickelt keine Zahlungen zwischen Studio und Kund:innen ab, auch keine Anzahlungen.",
      "GentleBook ist keine Registrierkasse.",
      "GentleBook rechnet nicht mit Krankenkassen ab.",
      "Erinnerungen gehen per E-Mail raus, nicht per SMS.",
    ],
    teamHeading: "Wer steckt hinter GentleBook?",
    team: "GentleBook wird in Wuppertal entwickelt. Bei Fragen zur Einrichtung sprichst du direkt mit den Menschen, die die Software bauen.",
  },
  en: {
    definition:
      `GentleBook is web-based studio software with online booking for salons, studios and practices. Clients book around the clock, while the studio manages calendar, staff, rooms and client data in one place. GentleBook starts at €${pricing.starter.monthly} per month and takes no commission on bookings.`,
    factsHeading: "GentleBook at a glance",
    facts: [
      { label: "Product type", value: "Online booking system and studio software (SaaS, runs in the browser)" },
      { label: "Made for", value: "Hair salons, barbershops, beauty, nail, tattoo and massage studios, physiotherapy, dog groomers and other appointment-based businesses" },
      { label: "Price", value: `Starter €${pricing.starter.monthly}, Pro €${pricing.professional.monthly}, Agency €${pricing.business.monthly} per month` },
      { label: "Commission", value: "No commission per booking" },
      { label: "Setup fee", value: "None" },
      { label: "Free trial", value: "14 days, no credit card, ends automatically without a subscription" },
      { label: "Cancellation", value: "Any time to the end of the paid month or year" },
      { label: "Digital client card", value: "For Apple Wallet and Google Wallet, in all plans" },
      { label: "Website languages", value: "German and English" },
      { label: "Based in", value: "Wuppertal, Germany" },
      { label: "Company", value: "A GentleGroup software" },
    ],
    audienceHeading: "Which businesses is GentleBook for?",
    audience:
      "GentleBook is for businesses that work by appointment, from one-person studios to teams with several locations. Depending on the industry there are dedicated features, such as a walk-in queue for barbershops, the refill rule for nail studios or NiSV documentation for beauty studios in Germany.",
    limitsHeading: "What GentleBook does not do",
    limitsIntro: "So you know what to expect before you try it:",
    limits: [
      "GentleBook is not a marketplace: there is no directory listing your studio next to others.",
      "GentleBook does not process payments between studios and clients, including deposits.",
      "GentleBook is not a cash register.",
      "GentleBook does not bill health insurers.",
      "Reminders are sent by email, not by text message.",
    ],
    teamHeading: "Who is behind GentleBook?",
    team: "GentleBook is developed in Wuppertal, Germany. If you have questions about setup, you talk directly to the people who build the software.",
  },
};

export const getAbout = (locale: Locale) => about[locale];
