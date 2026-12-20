import { Search, CreditCard, KeyRound } from "lucide-react";

const steps = [
  { icon: Search, title: "Trouvez un GP", text: "Choisissez votre destination et comparez les voyageurs : date de départ, prix au kilo, avis des autres utilisateurs." },
  { icon: CreditCard, title: "Réservez et payez", text: "Décrivez votre colis. Le montant est d'abord bloqué sur votre carte, puis débité seulement si le GP accepte." },
  { icon: KeyRound, title: "Remise avec un code", text: "À l'arrivée, votre proche donne le code de livraison au GP. C'est ce code qui déclenche son paiement." },
];

export function Steps() {
  return (
    <section id="comment-ca-marche" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-center text-sm font-semibold uppercase tracking-widest text-brand-500">Comment ça marche</p>
        <h2 className="mx-auto mt-3 max-w-2xl text-center text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
          Envoyer un colis, en trois étapes
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="group relative rounded-3xl bg-white p-8 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-xl">
              <span className="absolute right-7 top-6 text-6xl font-black text-brand-50 transition group-hover:text-brand-100">{i + 1}</span>
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-500/30">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="relative mt-6 text-xl font-bold text-gray-950">{s.title}</h3>
              <p className="relative mt-3 leading-relaxed text-gray-600">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
