import { Plane, Wallet, CalendarCheck } from "lucide-react";

const perks = [
  { icon: CalendarCheck, text: "Publiez votre trajet en quelques minutes : date, villes, kilos disponibles." },
  { icon: Wallet, text: "Vous fixez votre prix au kilo. GP Relay garde 10 %, le reste est pour vous." },
  { icon: Plane, text: "Vous acceptez seulement les colis qui vous conviennent." },
];

export function BecomeGp() {
  return (
    <section id="devenir-gp" className="scroll-mt-24 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-md rounded-[2.5rem] bg-gradient-to-br from-amber-100 via-orange-50 to-brand-50 p-8 sm:p-10">
            <div className="rounded-3xl bg-white p-6 shadow-xl">
              <p className="text-sm text-gray-500">Votre trajet</p>
              <p className="mt-1 flex items-center gap-2 text-xl font-bold text-gray-950">
                Paris <Plane className="h-5 w-5 text-brand-500" /> Bamako 🇲🇱
              </p>
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-gray-50 p-3">
                  <p className="text-gray-500">Kilos disponibles</p>
                  <p className="text-lg font-bold text-gray-950">20 kg</p>
                </div>
                <div className="rounded-2xl bg-gray-50 p-3">
                  <p className="text-gray-500">Votre prix</p>
                  <p className="text-lg font-bold text-gray-950">8 €/kg</p>
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-brand-50 p-4">
                <p className="text-sm text-brand-700">Si tous vos kilos sont réservés</p>
                <p className="text-2xl font-extrabold text-brand-600">144 € pour vous</p>
                <p className="text-xs text-brand-700/80">160 € moins 10 % de commission</p>
              </div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-500">Vous voyagez bientôt ?</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
            Rentabilisez votre billet en devenant GP
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">
            Il vous reste de la place dans vos valises ? Transportez des colis pour d&apos;autres
            personnes et soyez payé une fois la livraison confirmée.
          </p>
          <ul className="mt-8 space-y-4">
            {perks.map((p) => (
              <li key={p.text} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50">
                  <p.icon className="h-5 w-5 text-brand-600" />
                </span>
                <span className="pt-2 text-gray-700">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
