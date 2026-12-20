import Image from "next/image";
import { cn } from "@/lib/utils";

/** Capture réelle de l'app, dans un cadre d'iPhone simple. */
export function Screen({ src, alt, className, priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={cn("rounded-[2.6rem] bg-gray-900 p-[7px] shadow-[0_24px_60px_-18px_rgba(17,24,39,0.35)]", className)}>
      <Image
        src={src}
        alt={alt}
        width={760}
        height={1652}
        priority={priority}
        className="h-auto w-full rounded-[2.2rem]"
        sizes="(min-width: 1024px) 300px, 70vw"
      />
    </div>
  );
}
