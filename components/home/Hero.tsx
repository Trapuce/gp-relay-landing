import { CheckCircle2 } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";
import { StoreBadges } from "./StoreBadges";

const routes = ["🇸🇳 Dakar", "🇲🇱 Bamako", "🇨🇮 Abidjan", "🇬🇳 Conakry"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pt-32 pb-20 lg:pt-40">
      <div className="pointer-events-none absolute -top-40 -right-40 h-[560px] w-[560px] rounded-full bg-brand-200/40 blur-3xl" />
      <div className="pointer-events-none absolute top-60 -left-40 h-[420px] w-[420px] rounded-full bg-amber-200/30 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-5 lg:grid-cols-2">
        <div className="animate-rise">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm ring-1 ring-brand-100">
            ✈️ France ⇄ Afrique de l&apos;Ouest
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-gray-950 sm:text-5xl lg:text-6xl">
            Vos colis voyagent avec quelqu&apos;un qui part{" "}
            <span className="relative whitespace-nowrap text-brand-500">
              déjà
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 120 12" fill="none" aria-hidden>
                <path d="M2 9c30-6 80-8 116-3" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
            .
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            GP Relay vous met en relation avec des voyageurs (GP) qui ont de la place dans leurs
            bagages. Vous réservez quelques kilos, vous payez dans l&apos;app, et votre colis arrive
            chez vos proches.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {routes.map((r) => (
              <span key={r} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-200">
                {r}
              </span>
            ))}
          </div>
          <div className="mt-9">
            <StoreBadges />
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600">
            {["Inscription gratuite", "Argent versé au GP après la livraison", "Remboursé si le colis ne part pas"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-500" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="animate-rise-late">
          <PhoneMockup />
        </div>
      </div>
    </section>
  );
}
