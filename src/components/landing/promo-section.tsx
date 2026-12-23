import { BadgePercent } from "lucide-react";

import promoImage from "@/assets/promo.png";
import { InteractiveCard } from "@/components/motion/interactive-card";
import { Magnetic } from "@/components/motion/magnetic";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { PROMO_BENEFITS } from "@/constants/landing-data";
import { PROMO_DISCOUNT_PERCENT } from "@/constants/site-config";

export function PromoSection() {
  return (
    <section id="promo" className="promo-section site-container">
      <ScrollReveal variant="blur-up">
        <div className="promo-banner">
          <img src={promoImage} alt="Perjalanan darat dengan mobil saat senja" loading="lazy" />
          <div className="promo-shade" aria-hidden="true" />
          <div className="promo-content">
            <div className="promo-copy">
              <p className="eyebrow promo-eyebrow">
                <BadgePercent aria-hidden="true" /> Penawaran spesial
              </p>
              <h2>Hemat Lebih Banyak di Petualangan Berikutnya</h2>
              <p>
                Nikmati potongan harga hingga <strong>{PROMO_DISCOUNT_PERCENT}%</strong> untuk
                pemesanan pertama Anda. Penawaran berlaku terbatas!
              </p>
              <Magnetic>
                <a className="button button-accent" href="#booking">
                  Ambil Promo {PROMO_DISCOUNT_PERCENT}%
                </a>
              </Magnetic>
            </div>
            <div className="promo-benefits">
              {PROMO_BENEFITS.map(({ id, title, description, Icon }, index) => (
                <ScrollReveal key={id} variant="zoom-in" delayMs={100 + index * 70}>
                  <InteractiveCard
                    as="article"
                    className="promo-benefit"
                    maxTiltDeg={8}
                    spotlightColor="oklch(0.85 0.04 261 / 0.24)"
                  >
                    <Icon aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </InteractiveCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
