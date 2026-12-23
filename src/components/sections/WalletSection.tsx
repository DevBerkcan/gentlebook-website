import { ArrowRight, Gift, RefreshCw, WalletCards } from "lucide-react";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import WalletCard from "@/components/marketing/WalletCard";
import type { Dictionary } from "@/lib/dictionaries";

const icons = [WalletCards, RefreshCw, Gift];

/** Digitale Kundenkarte für Apple Wallet & Google Wallet */
export default function WalletSection({ dict, index }: { dict: Dictionary; index?: string }) {
  const t = dict.wallet;

  return (
    <section
      id="wallet"
      data-nav-theme="dark"
      className="relative mx-2 overflow-hidden rounded-[2rem] bg-night py-20 text-white sm:mx-4 sm:rounded-[2.75rem] sm:py-28"
      aria-labelledby="wallet-title"
    >
      <div className="u-container relative grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
        <div>
          <SectionHeading id="wallet-title" index={index} eyebrow={t.eyebrow} title={t.title} text={t.text} tone="dark" emphasize={3} />
          <ul className="mt-10 space-y-6">
            {t.points.map((point, i) => {
              const Icon = icons[i % icons.length];
              return (
                <li key={point.title} className="flex items-start gap-4">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <h3 className="font-semibold">{point.title}</h3>
                    <p className="mt-1 text-white/65">{point.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          {t.ctaHref && (
            <Link href={t.ctaHref} className="mt-10 inline-flex items-center gap-2 font-semibold text-white hover:underline">
              {t.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
          <p className="mt-10 text-xs text-white/50">{t.trademark}</p>
        </div>
        <Reveal variant="scale">
          <WalletCard card={t.card} />
        </Reveal>
      </div>
    </section>
  );
}
