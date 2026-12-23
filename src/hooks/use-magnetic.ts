import { useRef, type PointerEvent, type RefObject } from "react";

interface UseMagneticOptions {
  readonly strength?: number;
  readonly maxOffsetPx?: number;
}

interface UseMagneticResult<T extends HTMLElement> {
  readonly ref: RefObject<T | null>;
  readonly handlePointerMove: (event: PointerEvent<T>) => void;
  readonly handlePointerLeave: () => void;
}

const DEFAULT_STRENGTH = 0.26;
const DEFAULT_MAX_OFFSET_PX = 10;

function canUsePointerEffects(): boolean {
  if (typeof window === "undefined") return false;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  return !prefersReducedMotion && hasFinePointer;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Memberikan efek tarik magnet halus pada tombol saat kursor bergerak di atasnya.
 * Menggunakan CSS custom properties agar tidak memicu re-render React setiap frame.
 */
export function useMagnetic<T extends HTMLElement = HTMLSpanElement>(
  options: UseMagneticOptions = {},
): UseMagneticResult<T> {
  const { strength = DEFAULT_STRENGTH, maxOffsetPx = DEFAULT_MAX_OFFSET_PX } = options;
  const ref = useRef<T | null>(null);

  function handlePointerMove(event: PointerEvent<T>): void {
    const element = ref.current;
    if (!element || !canUsePointerEffects()) return;

    const rect = element.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;

    element.style.setProperty("--magnetic-x", `${clamp(offsetX, -maxOffsetPx, maxOffsetPx)}px`);
    element.style.setProperty("--magnetic-y", `${clamp(offsetY, -maxOffsetPx, maxOffsetPx)}px`);
    element.dataset["magneticActive"] = "true";
  }

  function handlePointerLeave(): void {
    const element = ref.current;
    if (!element) return;

    element.style.setProperty("--magnetic-x", "0px");
    element.style.setProperty("--magnetic-y", "0px");
    delete element.dataset["magneticActive"];
  }

  return {
    ref,
    handlePointerMove,
    handlePointerLeave,
  };
}
