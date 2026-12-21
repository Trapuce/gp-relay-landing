import Image from "next/image";
import { OpenApp } from "@/components/OpenApp";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vérification envoyée",
  description: "Votre vérification d'identité GP Relay est envoyée.",
  robots: { index: false, follow: false },
};

// Page où Stripe renvoie le GP après sa vérification d'identité : elle le ramène dans l'app
export default function IdentiteTerminee() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <Image src="/logo.png" alt="GP Relay" width={72} height={72} className="mx-auto mb-6 rounded-full" />
        <h1 className="text-2xl font-bold text-gray-900 mb-3">Vérification envoyée</h1>
        <p className="text-gray-600 mb-8">
          Merci ! Revenez dans l&apos;app GP Relay : votre statut s&apos;affichera dès que Stripe aura
          terminé la vérification, en général en quelques minutes.
        </p>
        <OpenApp />
      </div>
    </main>
  );
}
