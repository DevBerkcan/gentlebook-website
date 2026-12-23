import { pricing } from "@/lib/pricing";
import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";

export const barbershopContent: IndustryContent = {
  slug: "buchungssystem-barbershop",
  industryLabel: "Barbershops",
  metaTitle: "Buchungssystem für Barbershops mit Walk-in-Warteschlange | GentleBook",
  metaDescription:
    "Feste Termine und Walk-ins in einem System: Online-Buchung, digitale Warteschlange mit Wartezeit und Stempelkarte für Stammkunden. 14 Tage kostenlos testen.",
  h1: "Termine und Walk-ins in einem System",
  intro:
    "Die einen buchen online, die anderen stehen einfach in der Tür. GentleBook bringt beides zusammen: Online-Buchung für feste Termine und eine digitale Warteschlange für alle, die spontan kommen.",
  answer: {
    q: "Welches Buchungssystem eignet sich für Barbershops mit Walk-ins?",
    a: `GentleBook verbindet feste Online-Termine mit einer digitalen Walk-in-Warteschlange. Spontane Kunden tragen sich am Handy oder Tablet ein und sehen Position und geschätzte Wartezeit. Beides ist ab ${pricing.starter.monthly} € im Monat enthalten, ohne Provision pro Buchung.`,
  },
  painPoints: [
    {
      title: "Volle Bank, keiner weiß, wer dran ist",
      text: "Samstagmittag warten sechs Leute. Die Reihenfolge steht in deinem Kopf, und jeder fragt, wie lange es noch dauert.",
    },
    {
      title: "Wartende gehen wieder",
      text: "Wer keine Wartezeit kennt, schaut kurz rein und geht zum nächsten Shop.",
    },
    {
      title: "Das Telefon klingelt beim Schneiden",
      text: "Maschine aus, Handschuhe aus, Termin eintragen. Bei kurzen Slots kostet jeder Anruf spürbar Zeit.",
    },
    {
      title: "Stammkunden ohne Dankeschön",
      text: "Papier-Stempelkarten liegen zu Hause oder landen im Müll. Dabei kommen gerade Stammkunden alle paar Wochen wieder.",
    },
  ],
  fitHeading: "So läuft die Walk-in-Warteschlange",
  fitText: "Du schaltest die Warteschlange in den Einstellungen ein. Sie ist während deiner Öffnungszeiten aktiv.",
  fitPoints: [
    "Kunden tragen sich am eigenen Handy oder am Tablet im Laden ein",
    "Sie sehen ihre Position und die geschätzte Wartezeit",
    "Wer doch nicht warten will, trägt sich selbst wieder aus",
    "Dein Team ruft den Nächsten direkt aus der Liste auf",
    "Die Wartezeit berücksichtigt gewählte Leistungen und die Zahl deiner Barber",
    "Feste Termine laufen daneben ganz normal im Kalender",
  ],
  featuresHeading: "Weitere Funktionen für deinen Shop",
  features: [
    {
      title: "Buchung beim Lieblingsbarber",
      text: "Jeder Barber hat einen eigenen Kalender. Kunden wählen Leistung, Barber und Uhrzeit selbst.",
      plan: "starter",
    },
    {
      title: "Erinnerung nach ein paar Wochen",
      text: "Du legst pro Leistung einen Rhythmus fest. Wer überfällig ist und zugestimmt hat, bekommt automatisch eine E-Mail.",
      plan: "professional",
    },
    {
      title: "Digitale Stempelkarte",
      text: "Jeder wahrgenommene Termin zählt. Der Stempelstand steht in Apple Wallet oder Google Wallet.",
      plan: "business",
    },
  ],
  faq: [
    {
      q: "Brauchen Kunden eine App für die Warteschlange?",
      a: "Nein. Die Warteschlange läuft im Browser. Nach dem Eintragen bekommt jeder Kunde eine eigene Ticket-Seite mit Position und geschätzter Wartezeit.",
    },
    {
      q: "Ist die angezeigte Wartezeit verbindlich?",
      a: "Nein, sie ist eine Schätzung aus den Leistungen der Wartenden und der Zahl deiner aktiven Barber.",
    },
    {
      q: "In welchem Tarif ist die Warteschlange enthalten?",
      a: "In allen Tarifen. Die digitale Stempelkarte gehört zum Agency-Tarif, die automatische Kundenrückgewinnung gibt es ab Pro.",
    },
    {
      q: "Kann ich auch ganz ohne Walk-ins arbeiten?",
      a: "Ja. Die Warteschlange ist optional. Lässt du sie aus, sehen deine Kunden nur die normale Terminbuchung.",
    },
  ],
  ctaHeading: "Bereit für einen Samstag ohne Durcheinander?",
  ctaText: "Teste Online-Buchung und Warteschlange 14 Tage kostenlos in deinem Shop.",
  related: ["buchungssystem-friseur", "digitale-stempelkarte"],
};
