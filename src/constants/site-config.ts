import type { BookingDefaultValues, FooterLinkGroup, NavLinkItem } from "@/types/rental";

export const SITE_CONFIG = {
  name: "RentoDrive",
  tagline: "Rental Mobil",
  metaTitle: "RentoDrive | Rental Mobil Modern & Terpercaya",
  metaDescription:
    "Pilih mobil ideal untuk perjalanan harian, jangka panjang, dan korporat bersama RentoDrive.",
  phoneDisplay: "+62 (21) 555-0198",
  phoneHref: "tel:+62215550198",
  email: "halo@rentodrive.id",
  emailHref: "mailto:halo@rentodrive.id",
  address: "Jl. Jend. Sudirman Kav. 52, Jakarta Selatan",
  currency: "IDR",
  copyrightYear: 2026,
} as const;

export const PROMO_DISCOUNT_PERCENT = 20;

export const DEFAULT_BOOKING_VALUES: BookingDefaultValues = {
  pickupLocation: "Jakarta Pusat",
  pickupDate: "24 Des 2026",
  pickupTime: "10:00 WIB",
  returnDate: "27 Des 2026",
  returnTime: "10:00 WIB",
};

export const NAV_LINKS: readonly NavLinkItem[] = [
  { label: "Beranda", href: "#beranda" },
  { label: "Armada", href: "#armada" },
  { label: "Lokasi", href: "#lokasi" },
  { label: "Promo", href: "#promo" },
  { label: "Layanan", href: "#layanan" },
  { label: "Tentang Kami", href: "#tentang" },
  { label: "Hubungi Kami", href: "#kontak" },
];

export const POPULAR_CITIES: readonly string[] = [
  "Jakarta",
  "Bali",
  "Bandung",
  "Surabaya",
  "Yogyakarta",
];

export const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  {
    id: "tentang",
    title: "Perusahaan",
    links: [
      { label: "Tentang Kami", href: "#tentang" },
      { label: "Karier", href: "#tentang" },
      { label: "Syarat & Ketentuan", href: "#tentang" },
      { label: "Kebijakan Privasi", href: "#tentang" },
      { label: "Hubungi Kami", href: "#kontak" },
    ],
  },
  {
    title: "Informasi",
    links: [
      { label: "FAQ", href: "#layanan" },
      { label: "Panduan Sewa", href: "#layanan" },
      { label: "Asuransi", href: "#layanan" },
      { label: "Opsi Pembayaran", href: "#layanan" },
      { label: "Blog Perjalanan", href: "#layanan" },
    ],
  },
  {
    id: "lokasi",
    title: "Lokasi Populer",
    links: POPULAR_CITIES.map((city) => ({ label: city, href: "#booking" })),
  },
];
