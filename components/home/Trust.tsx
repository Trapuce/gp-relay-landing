import { Screen } from "./Screen";

const rows = [
  {
    src: "/app/prix.jpg",
    alt: "Détail du prix : transport et frais de service",
    title: "Un prix clair, payé dans l'app",
    points: [
      "Le voyageur fixe son prix au kilo. Les frais de service (5 % + 0,99 €) sont affichés avant de payer.",
      "Votre carte est débitée seulement si le voyageur accepte. Sans réponse sous 24 h, rien n'est débité.",
      "Vous annulez avant la remise du colis ? Tout vous est remboursé, frais compris.",
    ],
  },
  {
    src: "/app/profile.jpg",
    alt: "Profil d'un voyageur avec sa note et son identité vérifiée",
    title: "Vous savez à qui vous confiez votre colis",
    points: [
      "Chaque voyageur a un profil : sa note, ses avis et le nombre de colis livrés.",
      "Les membres peuvent faire vérifier leur pièce d'identité.",
      "Vous échangez avec le voyageur par la messagerie de l'app, sans donner votre numéro.",
    ],
  },
];

export function Trust() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl space-y-24 px-5">
        {rows.map((r, i) => (
          <div key={r.title} className={`grid items-center gap-12 md:grid-cols-2 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <Screen src={r.src} alt={r.alt} className="mx-auto w-[62%] max-w-[280px]" />
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-gray-950 sm:text-4xl">{r.title}</h2>
              <ul className="mt-8 space-y-5">
                {r.points.map((p) => (
                  <li key={p} className="border-l-2 border-brand-500 pl-4 leading-relaxed text-gray-700">{p}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
