/** Zentrale Listenpreise in Euro. Jahrespreise werden einmal jährlich abgerechnet. */
export const pricing = {
  trial: { monthly: 0, annual: 0 },
  starter: { monthly: 29, annual: 278 },
  professional: { monthly: 59, annual: 566 },
  business: { monthly: 99, annual: 950 },
} as const;

/** Nutzungsgrenzen je Tarif, `null` = unbegrenzt. Entspricht PlanLimits.cs im Backend. */
export const planLimits = {
  starter: { staff: 2, services: 15, bookings: 200 },
  professional: { staff: 10, services: 50, bookings: null },
  business: { staff: null, services: null, bookings: null },
} as const;

export type PlanId = keyof typeof pricing;
