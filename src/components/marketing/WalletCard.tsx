import { CalendarCheck, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Dictionary } from "@/lib/dictionaries";

const TOTAL_STAMPS = 10;
const COLLECTED_STAMPS = 6;

/** Beispielansicht der digitalen Kundenkarte — als solche gekennzeichnet, keine echten Daten. */
export default function WalletCard({ card }: { card: Dictionary["wallet"]["card"] }) {
  return (
    <figure className="mx-auto w-full max-w-sm">
      <div className="relative overflow-hidden rounded-[1.75rem] bg-brand-gradient p-6 text-white shadow-stage">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-white/80">{card.label}</p>
            <p className="mt-1 font-display text-2xl font-medium">{card.studio}</p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 font-display text-lg" aria-hidden="true">
            {card.studio.split(" ").at(-1)?.charAt(0)}
          </span>
        </div>

        <div className="mt-7 rounded-2xl bg-night/35 p-4">
          <p className="text-xs font-medium text-white/80">{card.stampLabel}</p>
          <div className="mt-3 grid grid-cols-5 gap-2" aria-hidden="true">
            {Array.from({ length: TOTAL_STAMPS }, (_, i) => (
              <span
                key={i}
                className={cn(
                  "flex aspect-square items-center justify-center rounded-full border",
                  i < COLLECTED_STAMPS ? "border-white bg-white text-violet" : "border-white/45"
                )}
              >
                {i < COLLECTED_STAMPS && <Check className="h-4 w-4" strokeWidth={3} />}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm font-medium">{card.stampText}</p>
        </div>

        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-night/35 p-4">
          <CalendarCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-xs font-medium text-white/80">{card.nextLabel}</p>
            <p className="mt-0.5 font-semibold tabular-nums">{card.nextDate}</p>
            <p className="text-sm text-white/85">{card.nextService}</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-xs opacity-60">{card.example}</figcaption>
    </figure>
  );
}
