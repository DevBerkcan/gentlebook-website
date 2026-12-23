import { pricing } from "@/lib/pricing";
import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";

export const physiotherapieContent: IndustryContent = {
  slug: "buchungssystem-physiotherapie",
  industryLabel: "Physiotherapiepraxen",
  metaTitle: "Terminsoftware für Physiotherapie: Serientermine | GentleBook",
  metaDescription:
    "Verordnungen mit Restzähler, Serientermine in einem Schritt und Raumplanung: Terminsoftware für Physiotherapiepraxen. 14 Tage kostenlos testen.",
  h1: "Sechs Einheiten, ein Schritt",
  intro:
    "Eine Verordnung bedeutet selten einen Termin, sondern sechs oder zehn. In GentleBook legst du die Verordnung an und buchst die ganze Serie auf einmal.",
  answer: {
    q: "Welche Terminsoftware eignet sich für Physiotherapiepraxen?",
    a: `GentleBook verwaltet Verordnungen mit Einheiten, Frequenz und Restzähler und bucht die ganze Behandlungsserie in einem Schritt. Räume und Liegen werden mitgeplant. Das ist ab ${pricing.starter.monthly} € im Monat enthalten. Eine Abrechnung mit Krankenkassen bietet GentleBook nicht.`,
  },
  painPoints: [
    {
      title: "Jede Einheit einzeln eintragen",
      text: "Sechs Termine suchen, abstimmen und notieren, und das bei jeder neuen Verordnung.",
    },
    {
      title: "Wie viele Einheiten sind noch offen?",
      text: "Ohne Zähler fällt erst am Empfang auf, dass die Verordnung aufgebraucht ist.",
    },
    {
      title: "Der Behandlungsbeginn rückt näher",
      text: "Verordnungen haben eine Frist. Auf Papier geht das Datum im Stapel leicht unter.",
    },
    {
      title: "Therapeut:in frei, Raum belegt",
      text: "Behandlungsräume sind knapp. Ein Kalender ohne Räume zeigt nur die halbe Wahrheit.",
    },
  ],
  fitHeading: "Verordnung anlegen, Serie buchen",
  fitText: "Alle Angaben stehen bei der Patientin oder dem Patienten, zusammen mit den gebuchten Terminen.",
  fitPoints: [
    "Heilmittel, Einheiten, Frequenz und verordnende Praxis festhalten",
    "Spätesten Behandlungsbeginn hinterlegen",
    "Restzähler: gebuchte Termine werden automatisch abgezogen",
    "Serie im festen Abstand planen und vor dem Buchen prüfen",
    "Belegte Tage werden übersprungen und dir angezeigt",
    "Kasse, privat, BG oder Selbstzahler pro Patient:in vermerken",
  ],
  featuresHeading: "Weitere Funktionen für deine Praxis",
  features: [
    {
      title: "Raum- & Geräteplanung",
      text: "Termine sind nur möglich, wenn auch ein passender Raum oder eine Liege frei ist.",
      plan: "starter",
    },
    {
      title: "Online-Buchung für Selbstzahler",
      text: "Leistungen ohne Verordnung können Patient:innen rund um die Uhr selbst buchen.",
      plan: "starter",
    },
    {
      title: "Auswertungen",
      text: "Auslastung, Ausfälle und Terminzahlen pro Teammitglied auf einen Blick.",
      plan: "professional",
    },
  ],
  faq: [
    {
      q: "Rechnet GentleBook mit den Krankenkassen ab?",
      a: "Nein. GentleBook verwaltet Verordnungen und Termine. Für die Abrechnung nutzt du weiterhin dein Abrechnungssystem oder deinen Dienstleister.",
    },
    {
      q: "Was passiert, wenn ein Termin der Serie nicht frei ist?",
      a: "GentleBook überspringt ihn und zeigt dir, welche Tage betroffen sind. Du planst sie dann einzeln nach.",
    },
    {
      q: "Zählen abgesagte Termine als verbraucht?",
      a: "Nein. Stornierte Termine und No-Shows werden nicht von den Einheiten abgezogen.",
    },
    {
      q: "In welchem Tarif sind Verordnungen enthalten?",
      a: "Verordnungen und Serientermine sind in allen Tarifen für Physiotherapiepraxen enthalten.",
    },
  ],
  ctaHeading: "Weniger Terminsuche am Empfang",
  ctaText: "Lege deine erste Verordnung an und teste GentleBook 14 Tage kostenlos.",
  related: ["buchungssystem-massage"],
};
