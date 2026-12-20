export function BecomeGp() {
  return (
    <section id="devenir-gp" className="scroll-mt-20 bg-brand-500 py-24 text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Vous voyagez bientôt ? Devenez GP.</h2>
          <p className="mt-5 text-lg leading-relaxed text-brand-50">
            Publiez votre trajet, fixez votre prix au kilo et acceptez seulement les colis qui vous
            conviennent. Vous êtes payé une fois la livraison confirmée par le code.
          </p>
        </div>
        <dl className="grid grid-cols-3 divide-x divide-white/20 rounded-2xl border border-white/20">
          <div className="p-5">
            <dt className="text-sm text-brand-100">Vos kilos</dt>
            <dd className="mt-1 whitespace-nowrap text-xl font-bold sm:text-2xl">20 kg</dd>
          </div>
          <div className="p-5">
            <dt className="text-sm text-brand-100">Votre prix</dt>
            <dd className="mt-1 whitespace-nowrap text-xl font-bold sm:text-2xl">8 €/kg</dd>
          </div>
          <div className="p-5">
            <dt className="text-sm text-brand-100">Pour vous</dt>
            <dd className="mt-1 whitespace-nowrap text-xl font-bold sm:text-2xl">144 €</dd>
          </div>
          <p className="col-span-3 border-t border-white/20 p-4 text-sm text-brand-100">
            Exemple si tous vos kilos sont réservés : 160 € moins 10 % de commission GP Relay.
          </p>
        </dl>
      </div>
    </section>
  );
}
