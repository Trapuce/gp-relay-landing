import { StoreBadges } from "./StoreBadges";

export function FinalCta() {
  return (
    <section className="px-3 pb-24 sm:px-5">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-brand-500 px-6 py-16 text-white sm:px-14">
        <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-amber-300/30 blur-3xl" />
        <div className="relative max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Le prochain départ est peut-être demain.
          </h2>
          <p className="mt-4 text-lg text-brand-50">
            GP Relay arrive bientôt sur iPhone et Android. Une question ? Écrivez-nous à{" "}
            <a href="mailto:contact@gprelay.com" className="font-semibold underline underline-offset-4">contact@gprelay.com</a>.
          </p>
          <div className="mt-8">
            <StoreBadges dark />
          </div>
        </div>
      </div>
    </section>
  );
}
