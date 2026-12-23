import { planLimits, pricing } from "@/lib/pricing";
import type { BlogPost } from "./types";

export const kostenGuide: BlogPost = {
  slug: "was-kostet-ein-online-buchungssystem",
  title: "Was kostet ein Online-Buchungssystem?",
  metaDescription:
    "Monatspreis, Provision oder kostenlos: Welche Kostenmodelle es bei Online-Buchungssystemen gibt, welche Zusatzkosten oft übersehen werden und wie du richtig vergleichst.",
  directAnswer: `Die Kosten eines Online-Buchungssystems hängen vom Preismodell ab: fester Monatspreis, Provision pro Buchung oder kostenloser Basistarif mit Einschränkungen. Bei GentleBook sind es ${pricing.starter.monthly} €, ${pricing.professional.monthly} € oder ${pricing.business.monthly} € im Monat, ohne Provision und ohne Einrichtungsgebühr.`,
  author: "GentleBook Redaktion",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  sections: [
    {
      heading: "Welche Preismodelle gibt es?",
      paragraphs: ["Fast alle Anbieter nutzen eines von drei Modellen oder mischen sie. Entscheidend ist, ob deine Kosten mit jeder Buchung steigen."],
      table: {
        head: ["Modell", "So wird abgerechnet", "Passt, wenn"],
        rows: [
          ["Fester Monatspreis", "Gleicher Betrag, egal wie viele Termine innerhalb des Tarifs", "du regelmäßig Termine hast und planbare Kosten willst"],
          ["Provision", "Anteil am Umsatz oder Betrag pro vermittelter Buchung", "du vor allem neue Kundschaft über einen Marktplatz suchst"],
          ["Kostenloser Basistarif", "Null Euro, dafür begrenzte Termine, Funktionen oder Fremdwerbung", "du sehr wenige Termine vergibst oder erst ausprobierst"],
        ],
      },
    },
    {
      heading: "Welche Zusatzkosten werden oft übersehen?",
      paragraphs: ["Der Preis auf der Übersichtsseite ist nicht immer der Endpreis. Frag vor dem Abschluss nach diesen Punkten:"],
      list: [
        "Einrichtungsgebühr oder kostenpflichtige Schulung",
        "Aufpreis pro Mitarbeiter:in oder pro Standort",
        "Kosten pro SMS-Erinnerung",
        "Gebühren für Zahlungsabwicklung",
        "Mindestlaufzeit und Kündigungsfrist",
        "Preis zuzüglich oder inklusive Umsatzsteuer",
      ],
    },
    {
      heading: "Was kostet GentleBook?",
      paragraphs: [
        "GentleBook hat drei Tarife mit festem Preis. Es gibt keine Provision und keine Einrichtungsgebühr. Die Preise sind Endpreise, weil nach § 19 UStG keine Umsatzsteuer ausgewiesen wird.",
      ],
      table: {
        head: ["Tarif", "Pro Monat", "Pro Jahr", "Mitarbeiter", "Buchungen pro Monat"],
        rows: [
          ["Starter", `${pricing.starter.monthly} €`, `${pricing.starter.annual} €`, `${planLimits.starter.staff}`, `${planLimits.starter.bookings}`],
          ["Pro", `${pricing.professional.monthly} €`, `${pricing.professional.annual} €`, `${planLimits.professional.staff}`, "unbegrenzt"],
          ["Agency", `${pricing.business.monthly} €`, `${pricing.business.annual} €`, "unbegrenzt", "unbegrenzt"],
        ],
      },
    },
    {
      heading: "Wie rechnest du aus, ob sich das lohnt?",
      paragraphs: [
        "Teile den Monatspreis durch deinen durchschnittlichen Umsatz pro Termin. Das Ergebnis ist die Zahl der Termine, die das System im Monat zusätzlich bringen oder retten muss.",
        `Rechenbeispiel: Bei ${pricing.starter.monthly} € im Monat und 40 € Umsatz pro Termin reicht rechnerisch ein einziger zusätzlicher Termin im Monat. Dazu kommt die Zeit, die du nicht mehr am Telefon verbringst.`,
      ],
    },
  ],
  faq: [
    { q: "Gibt es kostenlose Online-Buchungssysteme?", a: "Ja, einige Anbieter haben kostenlose Basistarife. Sie sind meist bei Terminen, Mitarbeitern oder Funktionen begrenzt. GentleBook hat keinen dauerhaft kostenlosen Tarif, lässt sich aber 14 Tage kostenlos testen." },
    { q: "Ist eine Jahreszahlung günstiger?", a: `Oft ja. Bei GentleBook kostet der Starter-Tarif ${pricing.starter.annual} € im Jahr statt ${pricing.starter.monthly * 12} € bei monatlicher Zahlung.` },
    { q: "Brauche ich für GentleBook eine Kreditkarte?", a: "Für den Test nicht. Er endet nach 14 Tagen, ohne dass automatisch ein kostenpflichtiges Abo entsteht." },
  ],
  related: ["/pricing", "/blog/buchungssystem-mit-oder-ohne-provision"],
};
