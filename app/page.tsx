import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Steps } from "@/components/home/Steps";
import { Trust } from "@/components/home/Trust";
import { BecomeGp } from "@/components/home/BecomeGp";
import { Uses } from "@/components/home/Uses";
import { FinalCta } from "@/components/home/FinalCta";
import { FAQ } from "@/components/sections/FAQ";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://gprelay.com/#organization",
      name: "GP Relay",
      url: "https://gprelay.com",
      logo: "https://gprelay.com/icon.png",
      contactPoint: {
        "@type": "ContactPoint",
        email: "contact@gprelay.com",
        contactType: "customer service",
        availableLanguage: "French",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://gprelay.com/#website",
      url: "https://gprelay.com",
      name: "GP Relay",
      publisher: { "@id": "https://gprelay.com/#organization" },
      inLanguage: "fr-FR",
    },
    {
      "@type": "MobileApplication",
      name: "GP Relay",
      operatingSystem: "iOS, Android",
      applicationCategory: "TravelApplication",
      description:
        "Envoyez vos colis et bagages entre Paris et l'Afrique de l'Ouest grâce à des voyageurs (GP). Rapide, fiable et abordable.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
        description: "Téléchargement gratuit",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen bg-white selection:bg-brand-100 selection:text-brand-900">
        <Navbar />
        <div className="flex-1 w-full">
          <Hero />
          <Steps />
          <Trust />
          <BecomeGp />
          <Uses />
          <FAQ />
          <FinalCta />
        </div>
        <Footer />
      </main>
    </>
  );
}
