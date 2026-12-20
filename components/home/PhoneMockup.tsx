import { Plane, Search, MapPin, ShieldCheck } from "lucide-react";

const trips = [
  { from: "Paris", to: "Dakar", flag: "🇸🇳", date: "Ven. 9 janv.", price: "9 €/kg", kg: "15 kg", name: "Aïssatou" },
  { from: "Paris", to: "Bamako", flag: "🇲🇱", date: "Mar. 13 janv.", price: "8 €/kg", kg: "20 kg", name: "Moussa" },
  { from: "Lyon", to: "Abidjan", flag: "🇨🇮", date: "Sam. 17 janv.", price: "10 €/kg", kg: "12 kg", name: "Fanta" },
];

/** Écran d'accueil de l'app, dessiné (exemple, pas de vraies personnes). */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[290px] sm:w-[310px]">
      <div className="rounded-[3rem] bg-gray-950 p-3 shadow-[0_40px_80px_-20px_rgba(2,51,27,0.55)]">
        <div className="overflow-hidden rounded-[2.4rem] bg-gray-50">
          <div className="bg-brand-500 px-5 pt-8 pb-16 text-white">
            <p className="text-xs opacity-80">Bonjour !</p>
            <p className="mt-1 text-lg font-bold leading-snug">Où part votre colis ?</p>
          </div>
          <div className="-mt-11 mx-4 rounded-2xl bg-white p-3 shadow-lg">
            <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2.5 text-sm">
              <MapPin className="h-4 w-4 text-brand-500" /> <span className="font-medium">Paris</span>
              <span className="ml-auto">🇫🇷</span>
            </div>
            <div className="mt-2 flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2.5 text-sm">
              <MapPin className="h-4 w-4 text-red-500" /> <span className="font-medium">Dakar</span>
              <span className="ml-auto">🇸🇳</span>
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-brand-500 py-2.5 text-sm font-semibold text-white">
              <Search className="h-4 w-4" /> Rechercher un GP
            </div>
          </div>
          <div className="space-y-2.5 px-4 pt-4 pb-6">
            <p className="text-sm font-bold text-gray-900">Prochains départs</p>
            {trips.map((t) => (
              <div key={t.to} className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-gray-100">
                <div className="flex items-center justify-between text-sm font-semibold text-gray-900">
                  <span>{t.from}</span>
                  <Plane className="h-4 w-4 text-brand-500" />
                  <span>{t.to} {t.flag}</span>
                </div>
                <div className="mt-2 flex gap-1.5 text-[11px] font-medium">
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-brand-700">{t.date}</span>
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-brand-700">{t.price}</span>
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-brand-700">{t.kg}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Bulles flottantes */}
      <div className="absolute -left-28 top-16 hidden lg:flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-gray-100 animate-float">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50">
          <ShieldCheck className="h-5 w-5 text-brand-600" />
        </span>
        <div className="leading-tight">
          <p className="text-xs text-gray-500">Paiement</p>
          <p className="text-sm font-semibold text-gray-900">protégé</p>
        </div>
      </div>
      <div className="absolute -right-28 bottom-16 hidden lg:block rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-gray-100 animate-float-late">
        <p className="text-xs text-gray-500">Code de livraison</p>
        <p className="mt-0.5 font-mono text-lg font-bold tracking-[0.3em] text-brand-600">4 8 2 1</p>
      </div>
    </div>
  );
}
