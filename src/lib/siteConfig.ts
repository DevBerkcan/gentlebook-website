/**
 * Zentrale Site-Konfiguration: Routen, Trial-Bedingungen, CTA-Ziele.
 * Zahlen/Bedingungen bewusst NICHT mehrfach als Freitext im Projekt verteilen —
 * hier ändern, überall zieht es nach.
 */

const externalAppUrl = (
  process.env.NEXT_PUBLIC_GENTLEBOOK_APP_URL ??
  "https://app.gentlebook.de"
).replace(/\/$/, "");

/** Öffentliche Hauptadresse der Marketing-Website (Canonical, Sitemap, Robots, JSON-LD). gentlebook.de ohne www leitet hierher weiter. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://www.gentlebook.de"
).replace(/\/$/, "");

/** API der App: Das Testformular legt hier das Buchungssystem an. */
export const TRIAL_SIGNUP_URL = `${(
  process.env.NEXT_PUBLIC_GENTLEBOOK_API_URL ??
  "https://gentlebook.runasp.net/api"
).replace(/\/$/, "")}/public/trial-signup`;

export const siteConfig = {
  name: "GentleBook",
  parentCompany: "GentleGroup",
  trialDays: 14,
  // Laut Preise-Sektion: Aktivierung eines Plans erfolgt aktuell manuell (~24h),
  // keine automatisierte Kartenabfrage vorgesehen. Vor Launch final bestätigen.
  trialRequiresCreditCard: false,
  // Ohne aktiven (angefragten) Plan wird die Admin-Oberfläche nach 14 Tagen
  // gesperrt statt automatisch in ein bezahltes Abo zu wechseln.
  trialAutoConverts: false,
  // Die eigentliche GentleBook-Anwendung (Admin/Tenant-Login). Marketing-Site
  // verlinkt "Anmelden" direkt dorthin statt auf eine eigene Login-Seite.
  externalAppUrl,
  externalLoginUrl: `${externalAppUrl}/admin/login`,
  // Echte Profil-URLs eintragen: erscheinen dann im Footer und als sameAs im Schema.
  social: { instagram: "", linkedin: "" },
  whatsappNumber: "491754701892",
  team: [
    {
      name: "Berk-Can",
      roleDe: "Gründer & Lead Developer",
      roleEn: "Founder & Lead Developer",
      image: "/berkcan.webp",
      calendarUrl: "https://calendar.app.google/NKTDowEPMRFjvDWV9",
    },
    {
      name: "Medin",
      roleDe: "Backend-Spezialist",
      roleEn: "Backend Specialist",
      image: "/medin.webp",
      calendarUrl: "https://calendar.app.google/zwXoTnXiZbopiSva7",
    },
  ],
  routes: {
    home: "/",
    features: "/features",
    pricing: "/pricing",
    industries: "/industries",
    howItWorks: "/how-it-works",
    faq: "/faq",
    about: "/about",
    blog: "/blog",
    contact: "/contact",
    login: "/login",
    register: "/register",
    demo: "/demo",
    privacy: "/datenschutz",
    imprint: "/impressum",
    terms: "/agb",
    b2b: "/b2b",
    processing: "/auftragsverarbeitung",
    subprocessors: "/unterauftragsverarbeiter",
    logo: "/logo",
  },
} as const;

export type SiteConfig = typeof siteConfig;
