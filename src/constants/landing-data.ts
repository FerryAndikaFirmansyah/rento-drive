import {
  BadgePercent,
  BriefcaseBusiness,
  CalendarCheck,
  CalendarDays,
  Camera,
  CarFront,
  Facebook,
  Gauge,
  Headphones,
  ReceiptText,
  ShieldCheck,
  Youtube,
} from "lucide-react";

import bmwImage from "@/assets/bmw.png";
import tucsonImage from "@/assets/hyundai.png";
import fordImage from "@/assets/mustang.png";
import toyotaImage from "@/assets/toyota.png";
import type { FeatureItem, RentalMode, SocialLinkItem, Vehicle } from "@/types/rental";

export const RENTAL_MODES: readonly RentalMode[] = [
  { id: "daily", label: "Sewa Mobil", cta: "Cari Mobil", Icon: CarFront },
  {
    id: "monthly",
    label: "Sewa Jangka Panjang",
    cta: "Cari Paket Bulanan",
    Icon: CalendarDays,
  },
  {
    id: "corporate",
    label: "Sewa Korporat",
    cta: "Ajukan Penawaran",
    Icon: BriefcaseBusiness,
  },
];

export const VEHICLE_LIST: readonly Vehicle[] = [
  {
    id: "toyota-corolla",
    name: "Toyota Corolla",
    category: "Ekonomi",
    seats: 5,
    transmission: "Otomatis",
    luggage: 2,
    priceLabel: "Rp 450rb",
    image: toyotaImage,
    alt: "Toyota Corolla putih",
  },
  {
    id: "hyundai-tucson",
    name: "Hyundai Tucson",
    category: "SUV",
    seats: 5,
    transmission: "Otomatis",
    luggage: 3,
    priceLabel: "Rp 690rb",
    image: tucsonImage,
    alt: "Hyundai Tucson navy",
  },
  {
    id: "bmw-5-series",
    name: "BMW 5 Series",
    category: "Mewah",
    seats: 5,
    transmission: "Otomatis",
    luggage: 2,
    priceLabel: "Rp 1,35jt",
    image: bmwImage,
    alt: "BMW 5 Series hitam navy",
  },
  {
    id: "ford-mustang",
    name: "Ford Mustang",
    category: "Konvertibel",
    seats: 4,
    transmission: "Otomatis",
    luggage: 2,
    priceLabel: "Rp 1,55jt",
    image: fordImage,
    alt: "Ford Mustang konvertibel putih",
  },
];

export const SERVICE_BENEFITS: readonly FeatureItem[] = [
  {
    id: "best-price",
    title: "Jaminan Harga Terbaik",
    description: "Tarif sewa paling kompetitif dan transparan di kelasnya.",
    Icon: BadgePercent,
  },
  {
    id: "free-cancellation",
    title: "Gratis Pembatalan",
    description: "Ubah atau batalkan jadwal sewa kapan saja tanpa denda.",
    Icon: CalendarCheck,
  },
  {
    id: "wide-fleet",
    title: "Pilihan Armada Luas",
    description: "Mulai dari city car ekonomis hingga sedan eksekutif.",
    Icon: CarFront,
  },
  {
    id: "support-24-7",
    title: "Dukungan 24/7",
    description: "Tim bantuan darurat dan layanan pelanggan siap setiap saat.",
    Icon: Headphones,
  },
];

export const PROMO_BENEFITS: readonly FeatureItem[] = [
  {
    id: "no-hidden-fees",
    title: "Tanpa Biaya Tersembunyi",
    description: "Harga transparan sesuai yang tertera.",
    Icon: ReceiptText,
  },
  {
    id: "unlimited-mileage",
    title: "Jarak Tempuh Bebas",
    description: "Berkendara leluasa tanpa batas kilometer.",
    Icon: Gauge,
  },
  {
    id: "full-insurance",
    title: "Asuransi Penuh",
    description: "Setiap unit dilindungi asuransi menyeluruh.",
    Icon: ShieldCheck,
  },
  {
    id: "easy-booking",
    title: "Pemesanan Mudah",
    description: "Booking unit hanya dalam hitungan menit.",
    Icon: CalendarDays,
  },
];

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  { label: "Instagram", href: "#kontak", Icon: Camera },
  { label: "Facebook", href: "#kontak", Icon: Facebook },
  { label: "YouTube", href: "#kontak", Icon: Youtube },
];
