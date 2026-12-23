import { useState } from "react";

interface UseFavoriteVehiclesResult {
  readonly favoriteIds: readonly string[];
  readonly isFavorite: (vehicleId: string) => boolean;
  readonly toggleFavorite: (vehicleId: string) => void;
}

/**
 * Mengelola daftar ID armada favorit pada state lokal komponen.
 */
export function useFavoriteVehicles(initialIds: readonly string[] = []): UseFavoriteVehiclesResult {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([...initialIds]);

  function isFavorite(vehicleId: string): boolean {
    return favoriteIds.includes(vehicleId);
  }

  function toggleFavorite(vehicleId: string): void {
    setFavoriteIds((currentIds) =>
      currentIds.includes(vehicleId)
        ? currentIds.filter((id) => id !== vehicleId)
        : [...currentIds, vehicleId],
    );
  }

  return {
    favoriteIds,
    isFavorite,
    toggleFavorite,
  };
}
