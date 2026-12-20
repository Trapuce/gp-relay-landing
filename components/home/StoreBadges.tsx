import { AppleIcon } from "@/components/icons/AppleIcon";
import Image from "next/image";

/** L'app n'est pas encore publiée : pas de lien. */
export function StoreBadges({ light = false }: { light?: boolean }) {
  const badge = light ? "bg-white text-gray-950" : "bg-gray-950 text-white";
  return (
    <div className="flex flex-wrap gap-3">
      <div className={`flex h-12 items-center gap-2.5 rounded-xl px-4 ${badge}`}>
        <AppleIcon className="h-5 w-5 fill-current" />
        <div className="leading-tight">
          <p className="text-[10px] opacity-70">Bientôt sur l&apos;</p>
          <p className="text-sm font-semibold">App Store</p>
        </div>
      </div>
      <div className={`flex h-12 items-center gap-2.5 rounded-xl px-4 ${badge}`}>
        <Image src="/icons8-google-play-store-nouveau-96.png" alt="" width={20} height={20} />
        <div className="leading-tight">
          <p className="text-[10px] opacity-70">Bientôt sur</p>
          <p className="text-sm font-semibold">Google Play</p>
        </div>
      </div>
    </div>
  );
}
