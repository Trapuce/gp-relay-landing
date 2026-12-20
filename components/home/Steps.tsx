import { Screen } from "./Screen";

const steps = [
  { src: "/app/results.jpg", alt: "Liste des trajets Paris – Dakar", title: "Trouvez un voyageur", text: "Choisissez votre destination : vous voyez les départs, le prix au kilo, la place libre et les avis." },
  { src: "/app/booking.jpg", alt: "Formulaire de réservation d'un colis", title: "Décrivez votre colis", text: "Type, poids et contenu. Le prix s'affiche tout de suite, avant de payer." },
  { src: "/app/suivi.jpg", alt: "Suivi du colis avec le code de livraison", title: "Remettez-le avec un code", text: "À l'arrivée, votre proche donne le code au voyageur. C'est ce code qui déclenche son paiement." },
];

export function Steps() {
  return (
    <section id="comment-ca-marche" className="scroll-mt-20 bg-gray-50 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="max-w-xl text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">
          Comment ça marche
        </h2>
        <div className="mt-14 grid gap-14 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <div key={s.title}>
              <Screen src={s.src} alt={s.alt} className="mx-auto w-[70%] max-w-[260px]" />
              <p className="mt-8 text-sm font-semibold text-brand-600">Étape {i + 1}</p>
              <h3 className="mt-1 text-xl font-bold text-gray-950">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
