import { Screen } from "./Screen";
import { StoreBadges } from "./StoreBadges";

export function Hero() {
  return (
    <section className="bg-white pt-28 lg:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.1fr_1fr]">
        <div className="pb-4 lg:pb-24">
          <p className="text-sm font-semibold text-brand-600">France ⇄ Afrique de l&apos;Ouest</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-gray-950 sm:text-5xl lg:text-[3.6rem]">
            Envoyez vos colis avec des voyageurs qui partent déjà.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-600">
            Trouvez un GP qui part vers Dakar, Bamako, Abidjan ou Conakry, réservez quelques kilos
            et payez dans l&apos;app. Le voyageur est payé quand votre proche a reçu le colis.
          </p>
          <div className="mt-8">
            <StoreBadges />
          </div>
          <p className="mt-4 text-sm text-gray-500">Version d&apos;essai en cours avec nos premiers utilisateurs.</p>
        </div>
        <div className="relative flex justify-center gap-5 lg:justify-end">
          <Screen src="/app/home.jpg" alt="Écran d'accueil de GP Relay : recherche d'un trajet" className="w-[46%] max-w-[270px] translate-y-10" priority />
          <Screen src="/app/trip.jpg" alt="Détail d'un trajet Paris – Dakar avec le prix au kilo" className="w-[46%] max-w-[270px]" priority />
        </div>
      </div>
      <div className="h-px bg-gray-100" />
    </section>
  );
}
