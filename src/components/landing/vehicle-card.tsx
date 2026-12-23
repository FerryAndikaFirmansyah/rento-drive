import { Heart, Luggage, Settings2, UsersRound } from "lucide-react";

import { InteractiveCard } from "@/components/motion/interactive-card";
import { Magnetic } from "@/components/motion/magnetic";
import { createRentalEmailLink } from "@/lib/rental-utils";
import type { Vehicle } from "@/types/rental";

interface VehicleCardProps {
  readonly vehicle: Vehicle;
  readonly isFavorite: boolean;
  readonly onToggleFavorite: (vehicleId: string) => void;
}

export function VehicleCard({ vehicle, isFavorite, onToggleFavorite }: VehicleCardProps) {
  const favoriteLabel = isFavorite
    ? `Hapus ${vehicle.name} dari favorit`
    : `Simpan ${vehicle.name} ke favorit`;

  return (
    <InteractiveCard as="article" className="vehicle-card" maxTiltDeg={8}>
      <div className="vehicle-image-wrap">
        <img src={vehicle.image} alt={vehicle.alt} loading="lazy" />
        <button
          className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
          type="button"
          aria-label={favoriteLabel}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(vehicle.id)}
        >
          <Heart aria-hidden="true" fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="vehicle-details">
        <p className="vehicle-category">{vehicle.category}</p>
        <h3>{vehicle.name}</h3>
        <div className="vehicle-specs">
          <span>
            <UsersRound aria-hidden="true" /> {vehicle.seats} Kursi
          </span>
          <span>
            <Settings2 aria-hidden="true" /> {vehicle.transmission}
          </span>
          <span>
            <Luggage aria-hidden="true" /> {vehicle.luggage} Bagasi
          </span>
        </div>
      </div>
      <footer className="vehicle-footer">
        <p>
          <strong>{vehicle.priceLabel}</strong> <span>/hari</span>
        </p>
        <Magnetic strength={0.2}>
          <a className="button button-outline" href={createRentalEmailLink(vehicle.name)}>
            Sewa
          </a>
        </Magnetic>
      </footer>
    </InteractiveCard>
  );
}
