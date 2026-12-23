import type { CSSProperties, ReactNode } from "react";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";

export type ScrollRevealVariant = "fade-up" | "fade-left" | "fade-right" | "zoom-in" | "blur-up";

interface ScrollRevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly variant?: ScrollRevealVariant;
  readonly delayMs?: number;
  readonly threshold?: number;
}

/**
 * Membungkus section atau elemen dengan animasi masuk saat terlihat di viewport.
 */
export function ScrollReveal({
  children,
  className,
  variant = "fade-up",
  delayMs = 0,
  threshold = 0.14,
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>({ threshold });
  const style: CSSProperties = { transitionDelay: `${delayMs}ms` };

  return (
    <div
      ref={ref}
      style={style}
      className={cn("reveal", `reveal-${variant}`, isVisible && "is-visible", className)}
    >
      {children}
    </div>
  );
}
