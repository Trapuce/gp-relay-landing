import { StoreBadges } from "./StoreBadges";

export function FinalCta() {
  return (
    <section className="border-t border-gray-100 bg-gray-50 py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-gray-950 sm:text-3xl">GP Relay arrive sur iPhone et Android.</h2>
          <p className="mt-2 text-gray-600">
            Une question ? <a href="mailto:contact@gprelay.com" className="font-semibold text-brand-600 underline underline-offset-4">contact@gprelay.com</a>
          </p>
        </div>
        <StoreBadges />
      </div>
    </section>
  );
}
