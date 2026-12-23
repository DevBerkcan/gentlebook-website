import type { Dictionary } from "@/lib/dictionaries";
import type { MinPlan } from "@/content/featureCatalog";
import { cn } from "@/lib/utils";

/** Zeigt, ab welchem Tarif eine Funktion enthalten ist */
export default function PlanBadge({ plan, labels, className }: { plan: MinPlan; labels: Dictionary["featureOverview"]; className?: string }) {
  const label = { starter: labels.allPlans, professional: labels.fromPro, business: labels.agency }[plan];
  return (
    <span
      className={cn(
        "inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold",
        plan === "starter" ? "bg-ink/[0.06] text-ink/70" : plan === "professional" ? "bg-violet/10 text-violet" : "bg-ink text-white",
        className
      )}
    >
      {label}
    </span>
  );
}
