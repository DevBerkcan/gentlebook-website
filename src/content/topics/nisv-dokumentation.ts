import { pricing } from "@/lib/pricing";
import type { IndustryContent } from "@/components/marketing/IndustryLandingPage";

export const nisvDokumentationContent: IndustryContent = {
  kind: "topic",
  slug: "nisv-dokumentation",
  industryLabel: "NiSV-Dokumentation",
  metaTitle: "NiSV-Dokumentation digital: Software für Kosmetikstudios | GentleBook",
  metaDescription:
    "Fachkunde, Gerätebuch, Beratungs- und Behandlungsprotokolle für Laser, IPL, HF, Ultraschall und EMS digital führen. NiSV-Modul für Kosmetikstudios. Jetzt testen.",
  h1: "NiSV-Dokumentation direkt am Termin",
  intro:
    "Wer mit Laser, IPL, Hochfrequenz, Ultraschall oder EMS arbeitet, muss vieles nachweisen. GentleBook führt Fachkunde, Gerätebuch und Protokolle an einem Ort, verbunden mit Kund:in und Termin.",
  answer: {
    q: "Welche Software hilft bei der NiSV-Dokumentation?",
    a: `GentleBook führt Fachkunde-Nachweise, Gerätebuch, Beratungs- und Behandlungsprotokolle für Laser, IPL, Hochfrequenz, Ultraschall und EMS digital, verbunden mit Kund:in und Termin. Das Modul gibt es für Kosmetikstudios ab dem Pro-Tarif für ${pricing.professional.monthly} € im Monat. Es ersetzt keine Rechtsberatung.`,
  },
  painHeading: "Wo Papierordner an ihre Grenzen kommen",
  painPoints: [
    { title: "Unterlagen an fünf Orten", text: "Zertifikate im Büro, Gerätebuch beim Gerät, Einwilligungen im Ordner. Bei einer Kontrolle beginnt die Suche." },
    { title: "Fachkunde läuft unbemerkt ab", text: "Nachweise müssen aktualisiert werden. Ohne Erinnerung fällt das Datum oft zu spät auf." },
    { title: "Protokoll fehlt vor der Behandlung", text: "Im vollen Tag wird die Aufklärung schnell nachgetragen statt vorher dokumentiert." },
    { title: "Zehn Jahre aufbewahren, dann löschen", text: "Beratungsprotokolle haben lange Fristen. Mit Papier behält das kaum jemand im Blick." },
  ],
  fitHeading: "Das übernimmt das NiSV-Modul",
  fitText: "Du ordnest deinen Leistungen die passende Technologie zu. Ab dann prüft GentleBook bei jedem Termin mit.",
  fitPoints: [
    "Fachkunde-Nachweise pro Mitarbeiter:in und Technologie mit Ablaufdatum",
    "Warnung, bevor ein Nachweis abläuft",
    "Buchung nur bei Mitarbeitenden mit gültiger Fachkunde",
    "Gerätebuch mit Einweisungen, Wartungen, Reparaturen und Störungen",
    "Beratungsprotokoll mit Behandlungsplan, Einverständnis und Unterschrift am Tablet",
    "Behandlungsprotokoll mit Gerät, Parametern, Hauttyp und Hautreaktion",
    "Protokolle bleiben unverändert erhalten, Korrekturen sind nachvollziehbar",
    "Automatische Löschung nach Ablauf der zehnjährigen Frist",
  ],
  featuresHeading: "Passt zu deinem Behandlungsalltag",
  features: [
    { title: "Mindestabstand", text: "Zu frühe Folgetermine werden bei der Online-Buchung abgelehnt, zum Beispiel vor Ablauf von 28 Tagen.", plan: "starter" },
    { title: "Behandlungspakete", text: "Sechs Laser-Sitzungen als Paket, mit offenen Sitzungen und fehlenden Folgeterminen im Blick.", plan: "professional" },
    { title: "Notizen diktieren (KI)", text: "Protokolltext einsprechen statt tippen. Nicht im kostenlosen Test enthalten.", plan: "professional" },
  ],
  faqHeading: "Häufige Fragen zur NiSV-Dokumentation",
  faq: [
    {
      q: "Welche Technologien deckt das Modul ab?",
      a: "Laser und IPL, Hochfrequenz, Ultraschall sowie Muskel-, Nerven- und Magnetfeldstimulation wie EMS.",
    },
    {
      q: "Bin ich mit GentleBook automatisch NiSV-konform?",
      a: "Nein. GentleBook hilft dir beim Dokumentieren, ersetzt aber weder Fachkunde noch Rechtsberatung. Für die Einhaltung der Vorschriften und die Anzeige deiner Geräte bei der Behörde bleibst du verantwortlich.",
    },
    {
      q: "In welchem Tarif ist das NiSV-Modul enthalten?",
      a: "In Pro und Agency, für Studios der Branche Kosmetik. Im 14-Tage-Test kannst du es ebenfalls nutzen.",
    },
    {
      q: "Was passiert mit den Protokollen, wenn ich den Tarif wechsle?",
      a: "Bestehende Protokolle bleiben erhalten und lesbar. Neue Einträge sind nur in Pro und Agency möglich.",
    },
  ],
  notice: "Diese Seite beschreibt Funktionen von GentleBook und ist keine Rechtsberatung.",
  ctaHeading: "Bring deine NiSV-Unterlagen an einen Ort",
  ctaText: "Teste das NiSV-Modul 14 Tage kostenlos in deinem Kosmetikstudio.",
  related: ["buchungssystem-kosmetikstudio"],
};
