import { pricing } from "@/lib/pricing";
import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";

export const tattoostudioContent: IndustryContent = {
  slug: "buchungssystem-tattoostudio",
  industryLabel: "Tattoostudios",
  metaTitle: "Buchungssystem für Tattoostudios: Anfragen & Termine | GentleBook",
  metaDescription:
    "Terminanfragen mit Referenzbildern, Preisrahmen per Antwort, Altersabfrage und automatische Pflegehinweise. Studio-Software für Tattoostudios. 14 Tage kostenlos testen.",
  h1: "Von der Motividee zum Termin, ohne DM-Chaos",
  intro:
    "Ein Tattoo beginnt selten mit einer Uhrzeit, sondern mit einer Idee. Bei GentleBook schicken Kund:innen dir alles Wichtige in einer Anfrage, und du entscheidest, wann daraus ein Termin wird.",
  answer: {
    q: "Welche Terminsoftware eignet sich für Tattoostudios?",
    a: `GentleBook sammelt Tattoo-Anfragen mit Motividee, Körperstelle, Größe, Stil und Referenzbildern in einem Formular. Du antwortest mit Preisrahmen und Buchungslink. Altersabfrage und automatische Pflegehinweise sind ab ${pricing.starter.monthly} € im Monat dabei. Anzahlungen wickelt GentleBook nicht ab.`,
  },
  painPoints: [
    {
      title: "Anfragen auf allen Kanälen",
      text: "Instagram, WhatsApp, E-Mail: Bilder hier, Körperstelle dort, und die Größe fehlt ganz.",
    },
    {
      title: "Ohne Details kein Preis",
      text: "Du fragst drei Mal nach, bevor du überhaupt einen Rahmen nennen kannst.",
    },
    {
      title: "Alter erst im Studio geklärt",
      text: "Wenn jemand zu jung ist und das erst am Termin auffällt, ist der halbe Tag verloren.",
    },
    {
      title: "Pflege wird falsch erinnert",
      text: "Mündliche Hinweise sind nach einer langen Session schnell vergessen. Die Rückfragen kommen abends.",
    },
  ],
  fitHeading: "So kommt eine Anfrage bei dir an",
  fitText: "Du schaltest Anfragen in den Einstellungen ein. Kund:innen füllen ein Formular aus, du antwortest aus GentleBook heraus.",
  fitPoints: [
    "Motividee, Stil, Körperstelle und Größe in einem Formular",
    "Referenzbilder direkt zur Anfrage hochladen",
    "Wunsch-Artist auswählen",
    "Bestätigung, dass die Person mindestens 18 Jahre alt ist",
    "Du antwortest mit Preisrahmen und auf Wunsch mit Buchungslink",
    "Alle Anfragen mit Status an einem Ort statt in fünf Postfächern",
  ],
  featuresHeading: "Weitere Funktionen für dein Tattoostudio",
  features: [
    {
      title: "Altersabfrage pro Leistung",
      text: "Du legst ein Mindestalter fest. Ohne Bestätigung ist die Online-Buchung nicht möglich.",
      plan: "starter",
    },
    {
      title: "Automatische Pflegehinweise",
      text: "Dein Pflegetext geht nach dem Termin per E-Mail raus, passend zur Leistung.",
      plan: "starter",
    },
    {
      title: "Digitale Anamnesebögen",
      text: "Allergien, Medikamente, Vorerkrankungen: Der Bogen wird vor dem Termin online ausgefüllt.",
      plan: "business",
    },
  ],
  faq: [
    {
      q: "Kann ich über GentleBook Anzahlungen kassieren?",
      a: "Nein. GentleBook wickelt keine Zahlungen zwischen dir und deinen Kund:innen ab. Wenn du Anzahlungen nimmst, regelst du das wie bisher direkt mit ihnen.",
    },
    {
      q: "Ersetzt die Altersabfrage die Ausweiskontrolle?",
      a: "Nein. Kund:innen bestätigen ihr Alter bei Anfrage oder Buchung selbst. Den Ausweis prüfst du weiterhin im Studio.",
    },
    {
      q: "Können Kund:innen auch direkt einen Termin buchen?",
      a: "Ja. Für Beratungen, kleine Motive oder Nachstechen kannst du normale Leistungen anbieten, die online buchbar sind.",
    },
    {
      q: "Hat jeder Artist einen eigenen Kalender?",
      a: "Ja, mit eigenen Arbeitszeiten, Pausen und Abwesenheiten.",
    },
  ],
  ctaHeading: "Hol deine Anfragen aus den DMs",
  ctaText: "Teste GentleBook 14 Tage kostenlos mit deinem Studio.",
  related: ["digitale-kundenkarte", "buchungssystem-barbershop"],
};
