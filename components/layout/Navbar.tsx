import Link from "next/link";

export function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-gray-100/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-500 text-sm font-black text-white">GP</span>
          <span className="text-xl font-extrabold tracking-tight text-gray-950">GP Relay</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-6 text-sm font-medium text-gray-600">
          <Link href="/#comment-ca-marche" className="hidden sm:block hover:text-brand-600">Comment ça marche</Link>
          <Link href="/#devenir-gp" className="hidden sm:block hover:text-brand-600">Devenir GP</Link>
          <Link href="/#faq" className="hidden sm:block hover:text-brand-600">FAQ</Link>
          <a href="mailto:contact@gprelay.com" className="rounded-full bg-brand-500 px-4 py-2 font-semibold text-white shadow-md shadow-brand-500/25 hover:bg-brand-600">
            Nous écrire
          </a>
        </div>
      </div>
    </nav>
  );
}
