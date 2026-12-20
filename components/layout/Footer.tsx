import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-500 text-sm font-black text-white">GP</span>
            <span className="text-lg font-extrabold text-gray-950">GP Relay</span>
          </div>
          <p className="mt-3 text-sm text-gray-500">Vos colis voyagent avec quelqu&apos;un qui part déjà.</p>
        </div>
        <div className="grid grid-cols-2 gap-10 text-sm">
          <ul className="space-y-3">
            <li><Link href="/#comment-ca-marche" className="text-gray-500 hover:text-brand-600">Comment ça marche</Link></li>
            <li><Link href="/#devenir-gp" className="text-gray-500 hover:text-brand-600">Devenir GP</Link></li>
            <li><Link href="/#faq" className="text-gray-500 hover:text-brand-600">FAQ</Link></li>
            <li><a href="mailto:contact@gprelay.com" className="text-gray-500 hover:text-brand-600">Contact</a></li>
          </ul>
          <ul className="space-y-3">
            <li><Link href="/cgv" className="text-gray-500 hover:text-brand-600">CGV</Link></li>
            <li><Link href="/politique-de-confidentialite" className="text-gray-500 hover:text-brand-600">Confidentialité</Link></li>
            <li><Link href="/mentions-legales" className="text-gray-500 hover:text-brand-600">Mentions légales</Link></li>
          </ul>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-gray-400">© {new Date().getFullYear()} GP Relay · Captures de l&apos;application avec des données d&apos;exemple.</p>
    </footer>
  );
}
