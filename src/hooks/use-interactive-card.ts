import { useRef, type PointerEvent, type RefObject } from "react";

interface UseInteractiveCardOptions {
  readonly enableTilt?: boolean;
  readonly enableSpotlight?: boolean;
  readonly maxTiltDeg?: number;
}

interface UseInteractiveCardResult<T extends HTMLElement> {
  readonly ref: RefObject<T | null>;
  readonly handlePointerMove: (event: PointerEvent<T>) => void;
  readonly handlePointerLeave: () => void;
}

const DEFAULT_MAX_TILT_DEG = 7;

function canUsePointerEffects(): boolean {
  if (typeof window === "undefined") return false;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  return !prefersReducedMotion && hasFinePointer;
}

/**
 * Menggabungkan animasi tilt 3D dan spotlight mengikuti kursor pada kartu.
 * Seluruh nilai diperbarui lewat CSS custom properties untuk menjaga performa 60fps.
 */
export function useInteractiveCard<T extends HTMLElement = HTMLElement>(
  options: UseInteractiveCardOptions = {},
): UseInteractiveCardResult<T> {
  const { enableTilt = true, enableSpotlight = true, maxTiltDeg = DEFAULT_MAX_TILT_DEG } = options;
  const ref = useRef<T | null>(null);

  function handlePointerMove(event: PointerEvent<T>): void {
    const element = ref.current;
    if (!element || !canUsePointerEffects()) return;

    const rect = element.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width;
    const relativeY = (event.clientY - rect.top) / rect.height;

    if (enableSpotlight) {
      element.style.setProperty("--spotlight-x", `${(relativeX * 100).toFixed(2)}%`);
      element.style.setProperty("--spotlight-y", `${(relativeY * 100).toFixed(2)}%`);
      element.dataset["spotlightActive"] = "true";
    }

    if (enableTilt) {
      const rotateY = (relativeX - 0.5) * 2 * maxTiltDeg;
      const rotateX = (0.5 - relativeY) * 2 * maxTiltDeg;
      element.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      element.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      element.dataset["tiltActive"] = "true";
    }
  }

  function handlePointerLeave(): void {
    const element = ref.current;
    if (!element) return;

    element.style.setProperty("--tilt-x", "0deg");
    element.style.setProperty("--tilt-y", "0deg");
    delete element.dataset["spotlightActive"];
    delete element.dataset["tiltActive"];
  }

  return {
    ref,
    handlePointerMove,
    handlePointerLeave,
  };
}
