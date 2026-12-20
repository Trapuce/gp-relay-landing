import { Lock, RotateCcw, Star, MessageCircle } from "lucide-react";

const points = [
  { icon: Lock, title: "Paiement protégé", text: "Votre argent est conservé par GP Relay et versé au GP seulement après la livraison." },
  { icon: RotateCcw, title: "Remboursement simple", text: "Le GP refuse ou ne répond pas sous 24 h ? Rien n'est débité. Vous annulez avant la remise du colis ? Tout est remboursé." },
  { icon: Star, title: "Avis après chaque envoi", text: "Chaque livraison peut être notée : vous savez avec qui vous voyagez." },
  { icon: MessageCircle, title: "Messagerie intégrée", text: "Organisez la remise du colis avec le GP, sans donner votre numéro." },
];

export function Trust() {
  return (
    <section className="px-3 sm:px-5">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-brand-800 px-6 py-16 text-white sm:px-12 lg:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand-500/40 blur-3xl" />
        <div className="relative grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">En toute confiance</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Votre argent ne part qu&apos;une fois le colis remis.
            </h2>
            <p className="mt-5 text-brand-100 leading-relaxed">
              Pas d&apos;espèces, pas de virement à un inconnu : tout passe par l&apos;app, avec
              Stripe pour le paiement.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {points.map((p) => (
              <div key={p.title} className="rounded-3xl bg-white/[0.07] p-6 ring-1 ring-white/10">
                <p.icon className="h-6 w-6 text-amber-300" />
                <h3 className="mt-4 font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-100">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
