import { NextResponse } from "next/server";
import { sendLeadNotification } from "@/lib/leadMail";

/**
 * Rückfallweg für das Testformular. Normalerweise legt die App-API das
 * Buchungssystem direkt an (siehe TrialForm). Ist sie nicht erreichbar, geht die
 * Anmeldung per E-Mail ans Team, damit niemand verloren geht.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.company !== "string" ||
    body.privacyAcknowledged !== true ||
    !body.name.trim() ||
    !body.email.trim() ||
    !body.company.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)
  ) {
    return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 400 });
  }

  try {
    await sendLeadNotification(`Testzugang bitte von Hand anlegen: ${body.company}`, {
      name: body.name,
      email: body.email,
      company: body.company,
      industry: body.industry ?? null,
      locale: body.locale ?? null,
      partnerCode:
        typeof body.partnerCode === "string" && /^[a-z0-9]{4,16}$/i.test(body.partnerCode)
          ? `${body.partnerCode} (Empfehlungslink: im Superadmin „Geworben von“ setzen)`
          : null,
      privacyAcknowledged: "Ja",
      requestReceivedAt: new Date().toISOString(),
      accountCreated: "Nein",
      trialStarted: "Nein",
      nextStep: "App war nicht erreichbar: im Superadmin ein neues System mit diesen Angaben anlegen",
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("[trial-request] Mailversand fehlgeschlagen", error);
  }

  return NextResponse.json({ ok: true });
}
