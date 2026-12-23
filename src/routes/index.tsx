import { createFileRoute } from "@tanstack/react-router";

import { BenefitsSection } from "@/components/landing/benefits-section";
import { BookingSection } from "@/components/landing/booking-section";
import { FleetSection } from "@/components/landing/fleet-section";
import { HeroSection } from "@/components/landing/hero-section";
import { NewsletterSection } from "@/components/landing/newsletter-section";
import { PromoSection } from "@/components/landing/promo-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { UtilityBar } from "@/components/layout/utility-bar";
import { SITE_CONFIG } from "@/constants/site-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: SITE_CONFIG.metaTitle },
      { name: "description", content: SITE_CONFIG.metaDescription },
      { property: "og:title", content: SITE_CONFIG.metaTitle },
      { property: "og:description", content: SITE_CONFIG.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="site-shell">
      <UtilityBar />
      <SiteHeader />

      <main>
        <HeroSection />
        <BookingSection />
        <BenefitsSection />
        <FleetSection />
        <PromoSection />
        <NewsletterSection />
      </main>

      <SiteFooter />
    </div>
  );
}
