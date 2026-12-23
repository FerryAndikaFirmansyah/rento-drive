import type { LucideIcon } from "lucide-react";

export type RentalModeId = "daily" | "monthly" | "corporate";

export interface RentalMode {
  readonly id: RentalModeId;
  readonly label: string;
  readonly cta: string;
  readonly Icon: LucideIcon;
}

export type VehicleCategory = "Ekonomi" | "SUV" | "Mewah" | "Konvertibel";

export interface Vehicle {
  readonly id: string;
  readonly name: string;
  readonly category: VehicleCategory;
  readonly seats: number;
  readonly transmission: "Otomatis" | "Manual";
  readonly luggage: number;
  readonly priceLabel: string;
  readonly image: string;
  readonly alt: string;
}

export interface FeatureItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly Icon: LucideIcon;
}

export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface FooterLinkGroup {
  readonly id?: string;
  readonly title: string;
  readonly links: readonly NavLinkItem[];
}

export interface SocialLinkItem {
  readonly label: string;
  readonly href: string;
  readonly Icon: LucideIcon;
}

export interface BookingDefaultValues {
  readonly pickupLocation: string;
  readonly pickupDate: string;
  readonly pickupTime: string;
  readonly returnDate: string;
  readonly returnTime: string;
}
