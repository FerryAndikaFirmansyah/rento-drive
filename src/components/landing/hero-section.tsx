import { ArrowRight } from "lucide-react";

import heroImage from "@/assets/hero.png";
import { Magnetic } from "@/components/motion/magnetic";

export function HeroSection() {
  return (
    <section id="beranda" className="hero-section">
      <img
        className="hero-image"
        src={heroImage}
        alt="Sedan melaju di jalan pesisir dengan pemandangan laut dan pegunungan"
        fetchPriority="high"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="site-container hero-content">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow hero-animate hero-animate-delay-1">
            Jelajahi dengan nyaman
          </p>
          <h1 className="hero-animate hero-animate-delay-2">
            Temukan Mobil Sempurna Untuk Setiap <span>Perjalanan</span>
          </h1>
          <p className="hero-description hero-animate hero-animate-delay-3">
            Jelajahi beragam pilihan armada terawat kami dan nikmati kebebasan berkendara dengan
            nyaman, aman, dan tepat waktu.
          </p>
          <div className="hero-animate hero-animate-delay-4">
            <Magnetic>
              <a className="button button-accent" href="#armada">
                Pesan Perjalanan Anda <ArrowRight aria-hidden="true" />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}
