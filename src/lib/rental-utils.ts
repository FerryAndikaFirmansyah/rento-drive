import { SITE_CONFIG } from "@/constants/site-config";

/**
 * Membangun tautan `mailto:` yang sudah diisi subjek dan pesan pertanyaan sewa armada.
 */
export function createRentalEmailLink(vehicleName: string): string {
  const subject = encodeURIComponent(`Pertanyaan sewa ${vehicleName}`);
  const body = encodeURIComponent(
    `Halo ${SITE_CONFIG.name}, saya tertarik menyewa ${vehicleName}. Mohon informasi ketersediaan dan persyaratannya.`,
  );

  return `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
}

/**
 * Melakukan scroll ke elemen tujuan dengan menghormati preferensi `prefers-reduced-motion`.
 */
export function scrollToSection(sectionId: string): void {
  const targetElement = document.getElementById(sectionId);
  if (!targetElement) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  targetElement.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
}

/**
 * Menghitung indeks tab berikutnya untuk navigasi keyboard panah kiri/kanan.
 * Mengembalikan `null` jika tombol yang ditekan bukan ArrowLeft atau ArrowRight.
 */
export function getNextTabIndex(
  currentIndex: number,
  totalTabs: number,
  key: string,
): number | null {
  if (totalTabs <= 0) return null;
  if (key !== "ArrowLeft" && key !== "ArrowRight") return null;

  const direction = key === "ArrowRight" ? 1 : -1;
  return (currentIndex + direction + totalTabs) % totalTabs;
}
