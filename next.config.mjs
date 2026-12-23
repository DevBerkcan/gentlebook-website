/** @type {import('next').NextConfig} */

// Die Buchungs-App läuft unter app.gentlebook.de. Früher lag sie direkt unter
// gentlebook.de – alte Links (Buchungsseiten in Instagram-Bios, QR-Codes,
// Studio-Pass- und Storno-Links aus E-Mails, Admin-Lesezeichen) werden hier
// dauerhaft auf die App umgeleitet. Pfad und Query-Parameter bleiben erhalten.
const APP_URL = (
  process.env.NEXT_PUBLIC_GENTLEBOOK_APP_URL ?? "https://app.gentlebook.de"
).replace(/\/$/, "");

const APP_ONLY_PATHS = [
  "admin",
  "superadmin",
  "booking",
  "my-bookings",
  "pass",
  "walk-in",
  "review",
  "intake-form",
  "trial-activation",
  "verify-email",
  "email-preferences",
];

const nextConfig = {
  reactStrictMode: true,
  // Three.js & drei werden nur client-seitig geladen (dynamic import, ssr:false).
  transpilePackages: ["three"],
  async redirects() {
    return APP_ONLY_PATHS.flatMap((segment) => [
      { source: `/${segment}`, destination: `${APP_URL}/${segment}`, permanent: true },
      { source: `/${segment}/:path*`, destination: `${APP_URL}/${segment}/:path*`, permanent: true },
    ]);
  },
};

export default nextConfig;
