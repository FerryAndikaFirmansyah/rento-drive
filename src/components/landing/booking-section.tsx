import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { useRef, useState, type FormEvent, type KeyboardEvent } from "react";

import { Magnetic } from "@/components/motion/magnetic";
import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { RENTAL_MODES } from "@/constants/landing-data";
import { DEFAULT_BOOKING_VALUES, SITE_CONFIG } from "@/constants/site-config";
import { getNextTabIndex, scrollToSection } from "@/lib/rental-utils";
import type { RentalModeId } from "@/types/rental";

const DEFAULT_MODE_ID: RentalModeId = "daily";

export function BookingSection() {
  const [activeModeId, setActiveModeId] = useState<RentalModeId>(DEFAULT_MODE_ID);
  const [searchNotice, setSearchNotice] = useState("");
  const tabButtonRefs = useRef<Partial<Record<RentalModeId, HTMLButtonElement | null>>>({});

  const selectedMode = RENTAL_MODES.find((mode) => mode.id === activeModeId) ?? RENTAL_MODES[0];

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setSearchNotice(
      `Ketersediaan langsung belum terhubung. Lihat armada pilihan kami dan konfirmasi jadwal melalui tim ${SITE_CONFIG.name}.`,
    );
    scrollToSection("armada");
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, currentIndex: number): void {
    const nextIndex = getNextTabIndex(currentIndex, RENTAL_MODES.length, event.key);
    if (nextIndex === null) return;

    event.preventDefault();
    const nextMode = RENTAL_MODES[nextIndex];
    if (!nextMode) return;

    setActiveModeId(nextMode.id);
    tabButtonRefs.current[nextMode.id]?.focus();
  }

  if (!selectedMode) return null;

  return (
    <section id="booking" className="booking-wrap site-container" aria-label="Pencarian armada">
      <ScrollReveal variant="fade-up" delayMs={120}>
        <div className="booking-tabs" role="tablist" aria-label="Mode sewa">
          {RENTAL_MODES.map((mode, index) => {
            const Icon = mode.Icon;
            const isActive = mode.id === activeModeId;
            return (
              <button
                key={mode.id}
                ref={(element) => {
                  tabButtonRefs.current[mode.id] = element;
                }}
                id={`mode-${mode.id}`}
                className={`booking-tab${isActive ? " booking-tab-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="booking-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveModeId(mode.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <Icon aria-hidden="true" />
                {mode.label}
              </button>
            );
          })}
        </div>

        <div
          id="booking-panel"
          className="booking-panel"
          role="tabpanel"
          aria-labelledby={`mode-${selectedMode.id}`}
          tabIndex={0}
        >
          <form className="booking-form" onSubmit={handleSearchSubmit}>
            <label className="field-group">
              <span>Lokasi Penjemputan</span>
              <span className="input-with-icon">
                <input
                  name="pickup-location"
                  type="text"
                  defaultValue={DEFAULT_BOOKING_VALUES.pickupLocation}
                  required
                />
                <MapPin aria-hidden="true" />
              </span>
            </label>
            <label className="field-group">
              <span>Tanggal Ambil</span>
              <span className="input-with-icon">
                <input
                  name="pickup-date"
                  type="text"
                  defaultValue={DEFAULT_BOOKING_VALUES.pickupDate}
                  required
                />
                <CalendarDays aria-hidden="true" />
              </span>
            </label>
            <label className="field-group">
              <span>Jam Ambil</span>
              <span className="input-with-icon">
                <input
                  name="pickup-time"
                  type="text"
                  defaultValue={DEFAULT_BOOKING_VALUES.pickupTime}
                  required
                />
                <Clock3 aria-hidden="true" />
              </span>
            </label>
            <label className="field-group">
              <span>Tanggal Kembali</span>
              <span className="input-with-icon">
                <input
                  name="return-date"
                  type="text"
                  defaultValue={DEFAULT_BOOKING_VALUES.returnDate}
                  required
                />
                <CalendarDays aria-hidden="true" />
              </span>
            </label>
            <label className="field-group">
              <span>Jam Kembali</span>
              <span className="input-with-icon">
                <input
                  name="return-time"
                  type="text"
                  defaultValue={DEFAULT_BOOKING_VALUES.returnTime}
                  required
                />
                <Clock3 aria-hidden="true" />
              </span>
            </label>
            <Magnetic className="magnetic-wrap-block" strength={0.2}>
              <button className="button button-primary search-button" type="submit">
                {selectedMode.cta}
              </button>
            </Magnetic>
          </form>
          {searchNotice && (
            <p className="form-notice" role="status">
              {searchNotice}
            </p>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}
