import type { BlogPost } from "./types";

export const provisionGuide: BlogPost = {
  slug: "buchungssystem-mit-oder-ohne-provision",
  title: "Buchungssystem mit oder ohne Provision: Was lohnt sich?",
  metaDescription:
    "Buchungsmarktplatz mit Provision oder eigenes Buchungssystem zum Festpreis? Unterschiede, Rechenbeispiel und Entscheidungshilfe für Salons und Studios.",
  directAnswer:
    "Ein Buchungssystem ohne Provision lohnt sich, wenn deine Kund:innen dich schon kennen und direkt bei dir buchen. Ein Marktplatz mit Provision kann sinnvoll sein, wenn du vor allem neue Kundschaft suchst. GentleBook arbeitet zum festen Monatspreis und nimmt keine Provision pro Buchung.",
  author: "GentleBook Redaktion",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  sections: [
    {
      heading: "Was ist der Unterschied?",
      paragraphs: [
        "Ein Marktplatz zeigt dein Studio neben anderen Betrieben und verdient an vermittelten Buchungen. Ein eigenes Buchungssystem ist deine Buchungsseite: Du verlinkst sie selbst, und wer dort landet, sieht nur dich.",
      ],
      table: {
        head: ["", "Marktplatz mit Provision", "Eigenes System zum Festpreis"],
        rows: [
          ["Kosten", "steigen mit den vermittelten Buchungen", "bleiben gleich"],
          ["Neue Kundschaft", "Reichweite des Marktplatzes", "über Google, Social Media und Empfehlungen"],
          ["Sichtbare Konkurrenz", "andere Studios auf derselben Seite", "keine"],
          ["Auftritt", "im Rahmen des Marktplatzes", "eigenes Logo und eigene Farben"],
        ],
      },
    },
    {
      heading: "Rechenbeispiel: Ab wann ist der Festpreis günstiger?",
      paragraphs: [
        "Angenommen, ein Marktplatz berechnet 20 % Provision und vermittelt dir im Monat Termine im Wert von 1.000 €. Dann zahlst du 200 €. Ein System zum Festpreis kostet denselben Betrag wie immer, auch wenn sich dein Umsatz verdoppelt.",
        "Die Zahlen sind nur ein Beispiel. Setz die Konditionen deines Anbieters ein und prüfe genau, für welche Buchungen die Provision anfällt: nur für neue Kund:innen oder auch für Stammkundschaft.",
      ],
    },
    {
      heading: "Wann passt welches Modell?",
      paragraphs: ["Diese Fragen helfen bei der Entscheidung:"],
      list: [
        "Kommt der größte Teil deiner Termine von Stammkund:innen? Dann spricht viel für den Festpreis.",
        "Hast du gerade eröffnet und viele freie Zeiten? Dann kann ein Marktplatz als Starthilfe nützlich sein.",
        "Willst du Kundendaten und Auftritt selbst in der Hand haben? Dann brauchst du eine eigene Buchungsseite.",
        "Beides geht auch gleichzeitig. Achte dann darauf, dass Stammkund:innen deinen eigenen Link bekommen und Zeiten nicht doppelt vergeben werden.",
      ],
    },
    {
      heading: "Wie bekommst du ohne Marktplatz neue Kund:innen?",
      paragraphs: ["Eine eigene Buchungsseite muss gefunden werden. Das sind die wichtigsten Wege:"],
      list: [
        "Google-Unternehmensprofil mit Buchungslink, aktuellen Fotos und Bewertungen",
        "Buchungslink in der Instagram-Bio und in Storys",
        "Empfehlungen: Bei GentleBook können Kund:innen ab dem Pro-Tarif einen persönlichen Link teilen, und beide bekommen eine Prämie",
        "Eigene Website mit einem gut sichtbaren Button „Termin buchen“",
      ],
    },
  ],
  faq: [
    { q: "Nimmt GentleBook eine Provision?", a: "Nein. Du zahlst nur den festen Preis deines Tarifs, unabhängig davon, wie viele Termine über deine Buchungsseite kommen." },
    { q: "Ist GentleBook ein Marktplatz?", a: "Nein. Deine Buchungsseite zeigt nur dein Studio, mit deinem Logo und deinen Farben." },
    { q: "Kann ich Marktplatz und eigenes Buchungssystem parallel nutzen?", a: "Ja, aber du musst freie Zeiten in beiden Systemen aktuell halten, damit keine Doppelbuchungen entstehen." },
  ],
  related: ["/blog/was-kostet-ein-online-buchungssystem", "/pricing"],
};
