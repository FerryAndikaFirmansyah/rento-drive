import { Mail } from "lucide-react";
import { useState, type FormEvent } from "react";

import { InteractiveCard } from "@/components/motion/interactive-card";
import { Magnetic } from "@/components/motion/magnetic";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { SITE_CONFIG } from "@/constants/site-config";

export function NewsletterSection() {
  const [newsletterNotice, setNewsletterNotice] = useState("");

  function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setNewsletterNotice(
      `Pendaftaran newsletter belum terhubung. Silakan email ${SITE_CONFIG.email} untuk meminta info penawaran.`,
    );
  }

  return (
    <section className="newsletter-section" aria-label="Newsletter">
      <div className="site-container">
        <ScrollReveal variant="fade-up">
          <InteractiveCard
            as="div"
            className="newsletter-panel"
            maxTiltDeg={2.5}
            spotlightColor="oklch(0.31 0.06 262 / 0.09)"
          >
            <span className="newsletter-icon">
              <Mail aria-hidden="true" />
            </span>
            <div className="newsletter-copy">
              <h2>Berlangganan Newsletter Kami</h2>
              <p>Dapatkan penawaran eksklusif, tips perjalanan, dan info armada terbaru.</p>
              {newsletterNotice && (
                <p className="form-notice" role="status">
                  {newsletterNotice}
                </p>
              )}
            </div>
            <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
              <label className="visually-hidden" htmlFor="newsletter-email">
                Alamat email untuk newsletter
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Masukkan alamat email Anda"
                required
              />
              <Magnetic>
                <button className="button button-primary" type="submit">
                  Berlangganan
                </button>
              </Magnetic>
            </form>
          </InteractiveCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
