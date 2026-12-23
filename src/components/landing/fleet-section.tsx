import { ArrowRight } from "lucide-react";

import { VehicleCard } from "@/components/landing/vehicle-card";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { VEHICLE_LIST } from "@/constants/landing-data";
import { useFavoriteVehicles } from "@/hooks/use-favorite-vehicles";

export function FleetSection() {
  const { isFavorite, toggleFavorite } = useFavoriteVehicles();

  return (
    <section id="armada" className="fleet-section">
      <div className="site-container">
        <ScrollReveal variant="fade-up">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Armada Populer</p>
              <h2>Pilih Mobil Impian Anda</h2>
            </div>
            <a className="text-link" href="#booking">
              Lihat Semua Armada <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </ScrollReveal>

        <div className="vehicle-grid">
          {VEHICLE_LIST.map((vehicle, index) => (
            <ScrollReveal key={vehicle.id} variant="zoom-in" delayMs={index * 90}>
              <VehicleCard
                vehicle={vehicle}
                isFavorite={isFavorite(vehicle.id)}
                onToggleFavorite={toggleFavorite}
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
