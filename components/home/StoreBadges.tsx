import { AppleIcon } from "@/components/icons/AppleIcon";
import Image from "next/image";

/** Badges des stores : l'app n'est pas encore publiée, donc pas de lien. */
export function StoreBadges({ dark = false }: { dark?: boolean }) {
  const badge = dark
    ? "bg-white/10 border-white/20 text-white"
    : "bg-gray-950 border-gray-950 text-white";
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap gap-3">
        <div className={`flex items-center gap-3 h-14 px-5 rounded-2xl border ${badge}`}>
          <AppleIcon className="w-6 h-6 fill-current" />
          <div className="leading-tight">
            <p className="text-[11px] opacity-70">Bientôt sur l&apos;</p>
            <p className="font-semibold">App Store</p>
          </div>
        </div>
        <div className={`flex items-center gap-3 h-14 px-5 rounded-2xl border ${badge}`}>
          <Image src="/icons8-google-play-store-nouveau-96.png" alt="" width={24} height={24} />
          <div className="leading-tight">
            <p className="text-[11px] opacity-70">Bientôt sur</p>
            <p className="font-semibold">Google Play</p>
          </div>
        </div>
      </div>
      <p className={`text-sm ${dark ? "text-brand-100" : "text-gray-500"}`}>
        Version d&apos;essai en cours avec nos premiers utilisateurs.
      </p>
    </div>
  );
}
