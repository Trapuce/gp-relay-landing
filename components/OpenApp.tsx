"use client";

import { useEffect } from "react";

// Lien qui ouvre l'écran de vérification d'identité de l'app GP Relay
const APP_LINK = "gprelay://identity-verification";

export function OpenApp() {
  useEffect(() => {
    // Ouvre l'app tout de suite ; iOS peut demander « Ouvrir dans GP Relay ? »
    window.location.href = APP_LINK;
  }, []);

  return (
    <a
      href={APP_LINK}
      className="inline-block rounded-full bg-brand-500 px-8 py-4 text-base font-semibold text-white shadow-sm hover:bg-brand-600"
    >
      Revenir dans l&apos;app
    </a>
  );
}
