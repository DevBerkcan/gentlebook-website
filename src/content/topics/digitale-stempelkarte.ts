import { pricing } from "@/lib/pricing";
import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";

export const digitaleStempelkarteContent: IndustryContent = {
  kind: "topic",
  slug: "digitale-stempelkarte",
  industryLabel: "Digitale Stempelkarte",
  metaTitle: "Digitale Stempelkarte für Salon & Studio | GentleBook",
  metaDescription:
    "Stempeln ohne Stempel: Jeder wahrgenommene Termin zählt automatisch, die Belohnung kommt als Gutschein. Für Friseure, Barbershops und Studios. Jetzt testen.",
  h1: "Die Stempelkarte, die sich selbst stempelt",
  intro:
    "Kein Papier, kein Stempel, kein Nachfragen an der Kasse. Jeder wahrgenommene Termin zählt automatisch, und wenn die Karte voll ist, stellt GentleBook die Belohnung aus.",
  answer: {
    q: "Wie funktioniert eine digitale Stempelkarte?",
    a: `Eine digitale Stempelkarte zählt Besuche automatisch, ohne Papier und Stempel. Bei GentleBook zählt jeder wahrgenommene Termin. Ist die Karte voll, bekommt die Person per E-Mail einen Gutschein als Belohnung. Die Stempelkarte gehört zum Agency-Tarif für ${pricing.business.monthly} € im Monat.`,
  },
  painHeading: "Was bei Papierkarten schiefgeht",
  painPoints: [
    { title: "Karte vergessen, Stempel weg", text: "„Kannst du mir das nachtragen?“ Das nächste Mal weiß es keiner mehr genau." },
    { title: "Stempel ohne Besuch", text: "Papierkarten lassen sich leicht selbst stempeln. Nachprüfen kannst du es nicht." },
    { title: "Kein Überblick", text: "Du weißt nicht, wer kurz vor der Belohnung steht und wer nach drei Stempeln weggeblieben ist." },
    { title: "Einlösen kostet Zeit", text: "Karte suchen, zählen, abrechnen, neue Karte ausgeben, während die nächste Person wartet." },
  ],
  fitHeading: "So funktioniert die digitale Stempelkarte",
  fitText: "Du legst einmal fest, nach wie vielen Besuchen es welche Belohnung gibt. Danach musst du nichts mehr tun.",
  fitPoints: [
    "Anzahl der Besuche frei wählbar",
    "Belohnung: Gratis-Behandlung, Prozentrabatt oder Gutschein mit festem Betrag",
    "Nur wahrgenommene Termine zählen, Stornos und No-Shows nicht",
    "Ist die Karte voll, wird automatisch ein Gutschein ausgestellt und per E-Mail verschickt",
    "Kund:innen sehen ihren Stand jederzeit auf ihrer persönlichen Kartenseite",
    "Auf Wunsch auch in Apple Wallet und Google Wallet",
  ],
  featuresHeading: "Mehr Kundenbindung mit GentleBook",
  features: [
    { title: "Automatische Kundenrückgewinnung", text: "Wer zu lange nicht da war und zugestimmt hat, bekommt eine freundliche Erinnerung.", plan: "professional" },
    { title: "Freunde werben Freunde", text: "Empfehlungslink für alle Kund:innen, mit deiner Prämie für beide Seiten.", plan: "professional" },
    { title: "Treuepunkte", text: "Zusätzlich oder statt Stempeln: Punkte für jeden wahrgenommenen Termin.", plan: "business" },
  ],
  faqHeading: "Häufige Fragen zur digitalen Stempelkarte",
  faq: [
    {
      q: "In welchem Tarif ist die Stempelkarte enthalten?",
      a: "Im Agency-Tarif. Im kostenlosen 14-Tage-Test kannst du sie vollständig ausprobieren.",
    },
    {
      q: "Müssen meine Kund:innen etwas installieren?",
      a: "Nein. Der Stempelstand steht auf der persönlichen Kartenseite im Browser. Wer möchte, speichert die Karte zusätzlich in Apple Wallet oder Google Wallet.",
    },
    {
      q: "Zählen auch Termine, die ich selbst eintrage?",
      a: "Ja. Entscheidend ist, dass der Termin wahrgenommen wurde, nicht wie er gebucht wurde.",
    },
    {
      q: "Wie wird die Belohnung eingelöst?",
      a: "Die Belohnung ist ein Gutschein mit eigenem Code. Dein Team löst ihn beim nächsten Termin ein.",
    },
  ],
  notice: "Apple Wallet ist eine Marke der Apple Inc., Google Wallet eine Marke der Google LLC.",
  ctaHeading: "Belohne Stammkund:innen ohne Zettel",
  ctaText: "Richte deine Stempelkarte ein und teste sie 14 Tage kostenlos.",
  showWalletCard: true,
  related: ["digitale-kundenkarte", "buchungssystem-barbershop"],
};
