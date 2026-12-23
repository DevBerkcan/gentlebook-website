import { pricing } from "@/lib/pricing";
import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";

export const digitaleKundenkarteContent: IndustryContent = {
  kind: "topic",
  slug: "digitale-kundenkarte",
  industryLabel: "Digitale Kundenkarte",
  metaTitle: "Digitale Kundenkarte für Apple Wallet & Google Wallet | GentleBook",
  metaDescription:
    "Deine Kund:innen speichern ihre Kundenkarte in Apple Wallet oder Google Wallet. Termine und Stempel aktualisieren sich automatisch, ohne eigene App. Jetzt testen.",
  h1: "Die digitale Kundenkarte für dein Studio",
  intro:
    "Deine Kund:innen speichern ihre persönliche Karte in Apple Wallet oder Google Wallet. Der nächste Termin ist immer dabei, ohne zusätzliche App und ohne Plastikkarte.",
  answer: {
    q: "Was ist eine digitale Kundenkarte?",
    a: `Eine digitale Kundenkarte ist die Kundenkarte eines Studios auf dem Smartphone, gespeichert in Apple Wallet oder Google Wallet statt auf Papier oder Plastik. Bei GentleBook zeigt sie den nächsten Termin und aktualisiert sich automatisch. Sie ist in allen Tarifen ab ${pricing.starter.monthly} € im Monat enthalten.`,
  },
  painHeading: "Warum Karten aus Papier und Plastik nicht mehr passen",
  painPoints: [
    { title: "Immer im falschen Portemonnaie", text: "Die Karte liegt zu Hause, also wird die nächste angefangen. Am Ende ist keine voll." },
    { title: "Termin vergessen", text: "Der Terminzettel klebt am Kühlschrank, die Bestätigung steckt irgendwo im Postfach." },
    { title: "Eine App lädt kaum jemand", text: "Für ein einzelnes Studio installiert fast niemand eine App. Die Wallet ist auf dem Smartphone schon da." },
    { title: "Karten veralten", text: "Was gedruckt ist, bleibt gedruckt. Neue Termine oder Guthaben stehen nicht darauf." },
  ],
  fitHeading: "So kommt die Karte aufs Smartphone",
  fitText:
    "Alle Kund:innen bekommen über die Bestätigungs-E-Mail eine persönliche Kartenseite. Von dort wandert die Karte mit einem Klick in die Wallet.",
  fitPoints: [
    "Karte in deiner Studiofarbe, mit deinem Namen",
    "Nächster Termin mit Datum, Uhrzeit und Leistung",
    "Ändert sich ein Termin, aktualisiert sich die Karte automatisch",
    "Direkter Link zum erneuten Buchen",
    "Check-in am Empfang: Code auf der Karte scannen, Termin ist als angekommen markiert",
    "Kein Konto und kein Passwort für deine Kund:innen",
  ],
  featuresHeading: "Was auf der Karte stehen kann",
  features: [
    { title: "Termine & Kontakt", text: "Nächster Termin, Adresse und Telefonnummer deines Studios.", plan: "starter" },
    { title: "Stempelstand", text: "Wie viele Besuche noch bis zur Belohnung fehlen.", plan: "business" },
    { title: "Gutscheine", text: "Aktive Gutscheine mit Code, Restwert und Gültigkeit.", plan: "business" },
  ],
  faqHeading: "Häufige Fragen zur digitalen Kundenkarte",
  faq: [
    {
      q: "Brauchen meine Kund:innen eine App?",
      a: "Nein, keine zusätzliche. Die Karte liegt in Apple Wallet auf dem iPhone oder in Google Wallet auf Android. Wer keine Wallet nutzt, öffnet dieselben Informationen auf der persönlichen Kartenseite im Browser.",
    },
    {
      q: "In welchem Tarif ist die Kundenkarte enthalten?",
      a: "Die Kundenkarte mit Apple Wallet und Google Wallet ist in allen Tarifen enthalten. Stempelkarte und Gutscheine gehören zum Agency-Tarif.",
    },
    {
      q: "Welche Daten gehen an Apple oder Google?",
      a: "Ohne Klick keine. Erst wenn jemand die Karte selbst in der Wallet speichert, werden die dafür nötigen Daten verarbeitet. Die Einzelheiten stehen in unserer Datenschutzerklärung.",
    },
    {
      q: "Muss ich etwas bei Apple oder Google einrichten?",
      a: "Nein. Du brauchst kein eigenes Entwicklerkonto. Die technische Anbindung übernimmt GentleBook.",
    },
  ],
  notice: "Apple Wallet ist eine Marke der Apple Inc., Google Wallet eine Marke der Google LLC.",
  ctaHeading: "Bring dein Studio in die Wallet",
  ctaText: "Teste die digitale Kundenkarte 14 Tage kostenlos mit deinen eigenen Terminen.",
  showWalletCard: true,
  related: ["digitale-stempelkarte"],
};
