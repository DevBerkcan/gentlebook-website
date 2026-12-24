"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";
import { siteConfig, TRIAL_SIGNUP_URL } from "@/lib/siteConfig";
import { localizedPath, type Locale } from "@/lib/locales";

type Copy = {
  nameLabel: string;
  emailLabel: string;
  companyLabel: string;
  industryLabel: string;
  industryPlaceholder: string;
  submit: string;
  submitting: string;
  privacyLabel: string;
  hint: string;
  privacyHint: string;
  privacyLink: string;
  errorRequired: string;
  errorEmail: string;
  errorGeneric: string;
  successTitle: string;
  successText: string;
  fallbackTitle: string;
  fallbackText: string;
  errorLimit: string;
  partnerHint: string;
};

/** Werte wie IndustryType in der App-API. */
const industries: { value: string; de: string; en: string }[] = [
  { value: "Hairdresser", de: "Friseursalon", en: "Hair salon" },
  { value: "Barbershop", de: "Barbershop", en: "Barbershop" },
  { value: "Beauty", de: "Kosmetik- & Beautystudio", en: "Beauty & cosmetics studio" },
  { value: "Nail", de: "Nagelstudio", en: "Nail studio" },
  { value: "Tattoo", de: "Tattoostudio", en: "Tattoo studio" },
  { value: "Massage", de: "Massage", en: "Massage" },
  { value: "Physio", de: "Physiotherapie", en: "Physiotherapy" },
  { value: "Other", de: "Andere Branche", en: "Other industry" },
];

class SignupError extends Error {}

const inputClass =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet";

export default function TrialForm({ dict, locale }: { dict: Copy; locale: Locale }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "fallback" | "error">("idle");
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  // Empfehlungslink eines Vertriebspartners: /register?partner=CODE. Nur aus der Adresse gelesen,
  // nichts wird im Browser gespeichert.
  const [partnerCode, setPartnerCode] = useState<string | null>(null);

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("partner")?.trim().toLowerCase();
    if (code && /^[a-z0-9]{4,16}$/.test(code)) setPartnerCode(code);
  }, []);

  /** true: Buchungssystem vorbereitet und E-Mail verschickt. false: App nicht erreichbar. */
  async function createTrial(payload: Record<string, unknown>): Promise<boolean> {
    let res: Response;
    try {
      res = await fetch(TRIAL_SIGNUP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(30_000),
      });
    } catch {
      return false;
    }
    if (res.ok) return true;
    if (res.status === 429) throw new SignupError(dict.errorLimit);
    if (res.status === 400) {
      const body = await res.json().catch(() => null);
      throw new SignupError(locale === "de" && typeof body?.message === "string" ? body.message : dict.errorGeneric);
    }
    return false;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const company = String(form.get("company") ?? "").trim();
    const industry = String(form.get("industry") ?? "").trim();
    const privacyAcknowledged = form.get("privacyAcknowledged") === "on";

    const nextErrors: Record<string, string> = {};
    if (!name) nextErrors.name = dict.errorRequired;
    if (!email) nextErrors.email = dict.errorRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = dict.errorEmail;
    if (!company) nextErrors.company = dict.errorRequired;
    if (!industry) nextErrors.industry = dict.errorRequired;
    if (!privacyAcknowledged) nextErrors.privacyAcknowledged = dict.errorRequired;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    trackEvent("signup_started");
    try {
      const website = String(form.get("website") ?? "");
      const created = await createTrial({ name, email, company, industry, privacyAcknowledged, website, partnerCode });
      if (!created) {
        // App nicht erreichbar: Anmeldung per E-Mail ans Team, damit niemand verloren geht.
        const res = await fetch("/api/trial", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, company, industry, locale, privacyAcknowledged, partnerCode }),
        });
        if (!res.ok) throw new Error("request_failed");
      }
      setEmail(email);
      setStatus(created ? "success" : "fallback");
      trackEvent("signup_completed");
    } catch (error) {
      setErrorMessage(error instanceof SignupError ? error.message : dict.errorGeneric);
      setStatus("error");
    }
  }

  if (status === "success" || status === "fallback") {
    const sent = status === "success";
    return (
      <div role="status" className="rounded-3xl border border-teal/30 bg-teal/10 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-teal" aria-hidden="true" />
        <h2 className="mt-4 font-display text-xl font-semibold text-ink">{sent ? dict.successTitle : dict.fallbackTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink/75 [overflow-wrap:anywhere]">
          {sent ? dict.successText.replace("{email}", email) : dict.fallbackText}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-describedby="trial-form-status">
      <div>
        <label htmlFor="trial-name" className="mb-1.5 block text-sm font-medium text-ink">
          {dict.nameLabel}
        </label>
        <input
          id="trial-name"
          name="name"
          type="text"
          autoComplete="name"
          className={inputClass}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "trial-name-error" : undefined}
        />
        {errors.name && (
          <p id="trial-name-error" className="mt-1.5 text-xs text-red-600">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="trial-email" className="mb-1.5 block text-sm font-medium text-ink">
          {dict.emailLabel}
        </label>
        <input
          id="trial-email"
          name="email"
          type="email"
          autoComplete="email"
          className={inputClass}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "trial-email-error" : undefined}
        />
        {errors.email && (
          <p id="trial-email-error" className="mt-1.5 text-xs text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="trial-company" className="mb-1.5 block text-sm font-medium text-ink">
          {dict.companyLabel}
        </label>
        <input
          id="trial-company"
          name="company"
          type="text"
          autoComplete="organization"
          className={inputClass}
          aria-invalid={Boolean(errors.company)}
          aria-describedby={errors.company ? "trial-company-error" : undefined}
        />
        {errors.company && (
          <p id="trial-company-error" className="mt-1.5 text-xs text-red-600">
            {errors.company}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="trial-industry" className="mb-1.5 block text-sm font-medium text-ink">
          {dict.industryLabel}
        </label>
        <select id="trial-industry" name="industry"
          className={inputClass}
          defaultValue=""
          aria-invalid={Boolean(errors.industry)}
          aria-describedby={errors.industry ? "trial-industry-error" : undefined}
        >
          <option value="" disabled>
            {dict.industryPlaceholder}
          </option>
          {industries.map((industry) => (
            <option key={industry.value} value={industry.value}>
              {industry[locale]}
            </option>
          ))}
        </select>
        {errors.industry && (
          <p id="trial-industry-error" className="mt-1.5 text-xs text-red-600">
            {errors.industry}
          </p>
        )}
      </div>

      {/* Spamfalle: für Menschen unsichtbar, nur Bots füllen das Feld aus. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="trial-website">Website</label>
        <input id="trial-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="space-y-3 rounded-2xl border border-ink/10 bg-white p-4 text-sm text-ink/80">
        <label className="flex items-start gap-3">
          <input name="privacyAcknowledged" type="checkbox" className="mt-1 h-4 w-4 accent-violet" />
          <span>
            {dict.privacyLabel}
          </span>
        </label>
        {errors.privacyAcknowledged && <p className="text-xs text-red-600">{errors.privacyAcknowledged}</p>}
      </div>

      <p className="rounded-xl bg-teal/10 px-4 py-3 text-xs leading-relaxed text-ink/70">
        {dict.hint}
      </p>

      {partnerCode && (
        <p className="rounded-xl bg-lavender/60 px-4 py-3 text-xs leading-relaxed text-ink/70">
          {dict.partnerHint}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className={cn(
          "flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-cta transition-all hover:-translate-y-0.5 hover:shadow-lifted disabled:cursor-not-allowed disabled:opacity-70"
        )}
      >
        {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {status === "submitting" ? dict.submitting : dict.submit}
      </button>

      <p id="trial-form-status" className="text-center text-xs leading-relaxed text-mist">
        {dict.privacyHint}{" "}
        <a href={localizedPath(locale, siteConfig.routes.privacy)} className="underline hover:text-ink">
          {dict.privacyLink}
        </a>
      </p>

      {status === "error" && (
        <p role="alert" className="text-center text-xs text-red-600">
          {errorMessage}
        </p>
      )}
    </form>
  );
}
