import type { Locale } from "@/lib/locales";

/**
 * Funktionskatalog — EINZIGE Quelle für die Funktionsübersicht (/features) und
 * die Tarif-Vergleichstabelle (/pricing).
 *
 * `plan` ist der kleinste Tarif, der die Funktion enthält. Die Zuordnung folgt den
 * Berechtigungen im Backend (Gentle.Book.API/Configuration: PlanLimits, *Gate.cs,
 * IndustryFeatures.cs). Ändert sich dort etwas, bitte hier nachziehen.
 */
export type MinPlan = "starter" | "professional" | "business";

type Text = Record<Locale, string>;

export type CatalogFeature = {
  title: Text;
  text: Text;
  plan: MinPlan;
  /** Nur für bestimmte Branchen verfügbar */
  industries?: Text;
  /** Deutschsprachige Detailseite */
  href?: string;
};

export type CatalogCategory = {
  id: "booking" | "loyalty" | "treatment" | "insights" | "business";
  title: Text;
  items: CatalogFeature[];
};

export const planOrder = ["starter", "professional", "business"] as const;

export function includesFeature(plan: MinPlan, feature: CatalogFeature) {
  return planOrder.indexOf(plan) >= planOrder.indexOf(feature.plan);
}

export const featureCatalog: CatalogCategory[] = [
  {
    id: "booking",
    title: { de: "Termine & Buchung", en: "Appointments & booking" },
    items: [
      {
        title: { de: "Eigene Online-Buchungsseite", en: "Your own online booking page" },
        text: {
          de: "Kund:innen buchen rund um die Uhr selbst — in deinen Farben und mit deinem Logo.",
          en: "Clients book themselves around the clock — in your colors and with your logo.",
        },
        plan: "starter",
      },
      {
        title: { de: "Mitarbeiterplanung", en: "Staff scheduling" },
        text: {
          de: "Eigener Kalender pro Teammitglied mit Arbeitszeiten, Pausen und Abwesenheiten.",
          en: "A calendar per team member with working hours, breaks and time off.",
        },
        plan: "starter",
      },
      {
        title: { de: "Bestätigungen & Erinnerungen per E-Mail", en: "Email confirmations & reminders" },
        text: {
          de: "Buchung, Erinnerung und Storno gehen automatisch raus.",
          en: "Booking, reminder and cancellation emails go out automatically.",
        },
        plan: "starter",
      },
      {
        title: { de: "Warteliste", en: "Waitlist" },
        text: {
          de: "Wird ein Termin frei, bekommt die nächste Person automatisch eine E-Mail und kann ihn übernehmen.",
          en: "When a slot frees up, the next person automatically gets an email and can take it.",
        },
        plan: "starter",
      },
      {
        title: { de: "No-Show-Schutz", en: "No-show protection" },
        text: {
          de: "Stornoregel bei der Buchung bestätigen lassen und nach mehreren No-Shows die Online-Buchung sperren.",
          en: "Have clients accept your cancellation rule and block online booking after repeated no-shows.",
        },
        plan: "starter",
      },
      {
        title: { de: "Raum- & Geräteplanung", en: "Room & equipment planning" },
        text: {
          de: "Nur buchbar, wenn auch Raum, Liege oder Gerät frei ist. Die Zuteilung läuft automatisch.",
          en: "Only bookable when the room, table or device is free too. Assignment is automatic.",
        },
        plan: "starter",
        industries: { de: "Massage, Kosmetik, Physio", en: "Massage, beauty, physio" },
      },
      {
        title: { de: "Partnermassage", en: "Couples massage" },
        text: {
          de: "Eine Buchung, zwei Therapeut:innen: Die zweite Person wird automatisch eingeplant.",
          en: "One booking, two therapists: the second person is scheduled automatically.",
        },
        plan: "starter",
        industries: { de: "Massage", en: "Massage" },
        href: "/buchungssystem-massage",
      },
      {
        title: { de: "Digitale Walk-in-Warteschlange", en: "Digital walk-in queue" },
        text: {
          de: "Kund:innen tragen sich online oder am Tablet ein und sehen Position und geschätzte Wartezeit.",
          en: "Clients join online or on a tablet and see their position and estimated wait.",
        },
        plan: "starter",
        industries: { de: "Barbershop", en: "Barbershop" },
        href: "/buchungssystem-barbershop",
      },
      {
        title: { de: "Anfragen mit Referenzbildern", en: "Requests with reference images" },
        text: {
          de: "Motividee, Körperstelle, Größe und Bilder kommen gesammelt an. Du antwortest mit Preisrahmen und Buchungslink.",
          en: "Idea, placement, size and images arrive together. You reply with a price range and booking link.",
        },
        plan: "starter",
        industries: { de: "Tattoo", en: "Tattoo" },
        href: "/buchungssystem-tattoostudio",
      },
    ],
  },
  {
    id: "loyalty",
    title: { de: "Kundenbindung", en: "Client loyalty" },
    items: [
      {
        title: { de: "Digitale Kundenkarte", en: "Digital client card" },
        text: {
          de: "Persönliche Seite mit nächstem Termin und Buchungslink — ohne App und ohne Passwort.",
          en: "A personal page with the next appointment and booking link — no app, no password.",
        },
        plan: "starter",
        href: "/digitale-kundenkarte",
      },
      {
        title: { de: "Apple Wallet", en: "Apple Wallet" },
        text: {
          de: "Kundenkarte auf dem iPhone speichern. Neue Termine erscheinen automatisch.",
          en: "Save the client card on iPhone. New appointments appear automatically.",
        },
        plan: "starter",
        href: "/digitale-kundenkarte",
      },
      {
        title: { de: "Google Wallet", en: "Google Wallet" },
        text: {
          de: "Dieselbe Karte für Android-Smartphones.",
          en: "The same card for Android phones.",
        },
        plan: "starter",
        href: "/digitale-kundenkarte",
      },
      {
        title: { de: "Freunde werben Freunde", en: "Refer a friend" },
        text: {
          de: "Persönlicher Empfehlungslink. Nach dem ersten Besuch bekommen beide Seiten deine Prämie.",
          en: "A personal referral link. After the first visit, both sides get your reward.",
        },
        plan: "professional",
      },
      {
        title: { de: "Automatische Kundenrückgewinnung", en: "Automatic client win-back" },
        text: {
          de: "Ist der empfohlene Abstand einer Leistung überschritten, geht eine Erinnerung per E-Mail raus — nur mit Einwilligung.",
          en: "When a service's recommended interval has passed, a reminder email goes out — only with the client's consent.",
        },
        plan: "professional",
      },
      {
        title: { de: "Digitale Stempelkarte & Treuepunkte", en: "Digital stamp card & loyalty points" },
        text: {
          de: "Jeder wahrgenommene Termin zählt. Ist die Karte voll, wird die Belohnung automatisch ausgestellt.",
          en: "Every completed appointment counts. When the card is full, the reward is issued automatically.",
        },
        plan: "business",
        href: "/digitale-stempelkarte",
      },
      {
        title: { de: "Digitale Gutscheine & 10er-Karten", en: "Digital vouchers & session cards" },
        text: {
          de: "Wert, Rabatt oder Behandlungen mit Restguthaben — auch als PDF und für die Wallet.",
          en: "Amount, discount or sessions with a running balance — also as a PDF and for the wallet.",
        },
        plan: "business",
      },
      {
        title: { de: "Kundenbewertungen", en: "Client reviews" },
        text: {
          de: "Nach dem Termin automatisch um eine Bewertung bitten.",
          en: "Automatically ask for a review after the appointment.",
        },
        plan: "business",
      },
    ],
  },
  {
    id: "treatment",
    title: { de: "Behandlung & Dokumentation", en: "Treatment & records" },
    items: [
      {
        title: { de: "Kundenakte", en: "Client records" },
        text: {
          de: "Besuchshistorie mit einer Notiz pro Termin.",
          en: "Visit history with a note per appointment.",
        },
        plan: "starter",
      },
      {
        title: { de: "Automatische Pflegehinweise", en: "Automatic aftercare instructions" },
        text: {
          de: "Pro Leistung hinterlegt, nach dem Termin per E-Mail verschickt.",
          en: "Stored per service and emailed after the appointment.",
        },
        plan: "starter",
      },
      {
        title: { de: "Altersabfrage", en: "Age check" },
        text: {
          de: "Mindestalter pro Leistung, das Kund:innen bei der Buchung bestätigen.",
          en: "A minimum age per service that clients confirm when booking.",
        },
        plan: "starter",
      },
      {
        title: { de: "Preis & Dauer nach Haarlänge", en: "Price & duration by hair length" },
        text: {
          de: "Kurz, mittel oder lang: Kund:innen wählen selbst, der Termin passt.",
          en: "Short, medium or long: clients choose, and the slot fits.",
        },
        plan: "starter",
        industries: { de: "Friseur", en: "Hair" },
        href: "/buchungssystem-friseur",
      },
      {
        title: { de: "Auffüll-Regel & Inspirationsfotos", en: "Refill rule & inspiration photos" },
        text: {
          de: "Auffüllen nur innerhalb deiner Frist buchbar, Wunschdesign direkt zur Buchung hochladen.",
          en: "Refills only bookable within your time limit; clients upload their desired design.",
        },
        plan: "starter",
        industries: { de: "Nagelstudio", en: "Nails" },
        href: "/buchungssystem-nagelstudio",
      },
      {
        title: { de: "Mindestabstand & Gesundheitsfragen", en: "Minimum interval & health questions" },
        text: {
          de: "Zu frühe Folgetermine werden abgelehnt, kritische Antworten führen zur Rücksprache statt zur Buchung.",
          en: "Follow-ups that are too early are declined; critical answers lead to a consultation instead of a booking.",
        },
        plan: "starter",
        industries: { de: "Kosmetik", en: "Beauty" },
        href: "/buchungssystem-kosmetikstudio",
      },
      {
        title: { de: "Verordnungen & Serientermine", en: "Prescriptions & appointment series" },
        text: {
          de: "Einheiten, Frequenz und Restzähler pro Patient:in, ganze Serie in einem Schritt buchen.",
          en: "Units, frequency and remaining sessions per patient; book the whole series in one step.",
        },
        plan: "starter",
        industries: { de: "Physiotherapie", en: "Physiotherapy" },
        href: "/buchungssystem-physiotherapie",
      },
      {
        title: { de: "Behandlungs- & Sitzungsplanung", en: "Treatment & session planning" },
        text: {
          de: "Behandlungspakete mit offenen Sitzungen und eine Liste aller fehlenden Folgetermine.",
          en: "Treatment packages with open sessions and a list of all missing follow-ups.",
        },
        plan: "professional",
      },
      {
        title: { de: "Farb- & Design-Kartei", en: "Color & design records" },
        text: {
          de: "Rezepturen und Nageldesigns speichern und beim nächsten Besuch übernehmen.",
          en: "Save color formulas and nail designs and reuse them at the next visit.",
        },
        plan: "professional",
        industries: { de: "Friseur, Nagelstudio", en: "Hair, nails" },
      },
      {
        title: { de: "NiSV-Dokumentation", en: "NiSV documentation (Germany)" },
        text: {
          de: "Fachkunde, Gerätebuch, Beratungs- und Behandlungsprotokolle an einem Ort.",
          en: "Operator qualifications, device log, consultation and treatment records in one place.",
        },
        plan: "professional",
        industries: { de: "Kosmetik", en: "Beauty" },
        href: "/nisv-dokumentation",
      },
      {
        title: { de: "Digitale Anamnesebögen", en: "Digital intake forms" },
        text: {
          de: "Kund:innen füllen den Bogen vor dem Termin online aus. Vorlagen je Branche.",
          en: "Clients complete the form online before their appointment. Templates per industry.",
        },
        plan: "business",
        industries: { de: "branchenabhängig", en: "industry-dependent" },
      },
    ],
  },
  {
    id: "insights",
    title: { de: "Auswertung & KI", en: "Insights & AI" },
    items: [
      {
        title: { de: "Analytics & Umsatzberichte", en: "Analytics & revenue reports" },
        text: {
          de: "Umsatz, Auslastung, No-Show-Quote, Neu- und Stammkund:innen auf einen Blick.",
          en: "Revenue, utilization, no-show rate, new and returning clients at a glance.",
        },
        plan: "professional",
      },
      {
        title: { de: "Digitaler Behandlungsberater", en: "Digital treatment finder" },
        text: {
          de: "Ein paar Fragen auf der Buchungsseite führen zur passenden Leistung.",
          en: "A few questions on the booking page lead to the right service.",
        },
        plan: "professional",
      },
      {
        title: { de: "Notizen diktieren (KI)", en: "Dictated notes (AI)" },
        text: {
          de: "Behandlungsnotizen einsprechen, die KI bereitet den Text auf. Nicht im Test enthalten.",
          en: "Speak your treatment notes and AI tidies up the text. Not included in the trial.",
        },
        plan: "professional",
        industries: { de: "Kosmetik", en: "Beauty" },
      },
      {
        title: { de: "KI-Beratung & KI-Chat", en: "AI advice & AI chat" },
        text: {
          de: "Persönliche Erklärungen im Behandlungsberater und ein Chat auf der Buchungsseite. Nicht im Test enthalten.",
          en: "Personal explanations in the treatment finder plus a chat on your booking page. Not included in the trial.",
        },
        plan: "business",
      },
    ],
  },
  {
    id: "business",
    title: { de: "Marke & Betrieb", en: "Brand & operations" },
    items: [
      {
        title: { de: "Eigene Link-Seite", en: "Your link page" },
        text: {
          de: "Buchung, Social-Profile und Kontakt auf einer Seite für deine Bio.",
          en: "Booking, social profiles and contact on one page for your bio.",
        },
        plan: "starter",
      },
      {
        title: { de: "Eigene Domain", en: "Custom domain" },
        text: {
          de: "Deine Buchungsseite unter deiner eigenen Adresse.",
          en: "Your booking page at your own address.",
        },
        plan: "business",
      },
      {
        title: { de: "Standorte mit eigenen Admins", en: "Locations with their own admins" },
        text: {
          de: "Jede Standortleitung sieht nur den eigenen Standort.",
          en: "Each location manager only sees their own location.",
        },
        plan: "business",
      },
      {
        title: { de: "API-Zugang", en: "API access" },
        text: {
          de: "GentleBook mit deinen eigenen Systemen verbinden.",
          en: "Connect GentleBook with your own systems.",
        },
        plan: "business",
      },
    ],
  },
];
