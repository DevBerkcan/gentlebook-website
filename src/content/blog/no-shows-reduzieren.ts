import type { BlogPost } from "./types";

export const noShowGuide: BlogPost = {
  slug: "no-shows-reduzieren",
  title: "No-Shows reduzieren: 7 Maßnahmen für Salons und Studios",
  metaDescription:
    "Kund:innen erscheinen nicht zum Termin? Sieben praktische Maßnahmen gegen No-Shows: Erinnerungen, einfache Absage, Warteliste, klare Stornoregel und mehr.",
  directAnswer:
    "No-Shows reduzierst du am besten mit einer Kombination aus automatischer Erinnerung, einfacher Absagemöglichkeit, klarer Stornoregel bei der Buchung und einer Warteliste, die frei gewordene Termine nachbesetzt. Wer wiederholt nicht erscheint, sollte nicht mehr unbegrenzt online buchen können.",
  author: "GentleBook Redaktion",
  publishedAt: "2026-12-23",
  updatedAt: "2026-12-23",
  sections: [
    {
      heading: "Warum erscheinen Kund:innen nicht?",
      paragraphs: [
        "Meist steckt keine böse Absicht dahinter: Der Termin wurde vergessen, etwas kam dazwischen, oder die Absage war zu umständlich. Genau dort setzen die wirksamsten Maßnahmen an.",
      ],
    },
    {
      heading: "Die 7 Maßnahmen",
      paragraphs: ["Du musst nicht alles auf einmal einführen. Die ersten drei Punkte sind schnell umgesetzt."],
      list: [
        "Sofort bestätigen: Eine E-Mail direkt nach der Buchung mit Datum, Uhrzeit und Adresse.",
        "Rechtzeitig erinnern: Eine automatische Erinnerung vor dem Termin, damit noch Zeit zum Absagen bleibt.",
        "Absagen leicht machen: Ein Link zum Stornieren ist besser als ein Anruf, den niemand machen möchte.",
        "Stornoregel zeigen: Sag vor der Buchung klar, bis wann kostenlos abgesagt werden kann, und lass das bestätigen.",
        "Warteliste nutzen: Wird ein Termin frei, bekommt die nächste Person automatisch Bescheid.",
        "Wiederholte Ausfälle erkennen: Wer mehrfach fehlt, bucht nur noch nach Rücksprache.",
        "Termin sichtbar machen: Eine Karte in Apple Wallet oder Google Wallet hält den nächsten Termin auf dem Handy bereit.",
      ],
    },
    {
      heading: "Wie hilft GentleBook gegen No-Shows?",
      paragraphs: [
        "Bestätigung, Erinnerung per E-Mail, Storno-Link, Stornoregel, Warteliste und Wallet-Karte sind in allen Tarifen enthalten. Nach einer von dir festgelegten Zahl von No-Shows kann GentleBook die Online-Buchung für diese Person sperren.",
        "GentleBook zieht dabei kein Geld ein. Es gibt keine Anzahlungen und keine automatischen Ausfallgebühren über die Software.",
      ],
    },
    {
      heading: "Darf ich eine Ausfallgebühr verlangen?",
      paragraphs: [
        "Das hängt von deinen Vertragsbedingungen und vom Einzelfall ab. Wichtig ist, dass die Regel vor der Buchung klar erkennbar war. Lass die Formulierung im Zweifel rechtlich prüfen, dieser Artikel ist keine Rechtsberatung.",
      ],
    },
  ],
  faq: [
    { q: "Was ist ein No-Show?", a: "Ein No-Show ist ein gebuchter Termin, zu dem die Person nicht erscheint und den sie auch nicht abgesagt hat." },
    { q: "Verschickt GentleBook Erinnerungen per SMS?", a: "Nein, Bestätigungen und Erinnerungen gehen per E-Mail raus." },
    { q: "Wie funktioniert die Warteliste bei GentleBook?", a: "Wird ein Termin frei, bekommt die nächste Person auf der Liste eine E-Mail. Der Termin bleibt 15 Minuten für sie reserviert." },
  ],
  related: ["/features", "/digitale-kundenkarte"],
};
