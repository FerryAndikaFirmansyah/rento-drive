import type { ReactNode } from "react";

import { useMagnetic } from "@/hooks/use-magnetic";
import { cn } from "@/lib/utils";

interface MagneticProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly strength?: number;
  readonly maxOffsetPx?: number;
}

/**
 * Pembungkus efek magnetic untuk tombol atau tautan CTA utama.
 */
export function Magnetic({
  children,
  className,
  strength = 0.26,
  maxOffsetPx = 10,
}: MagneticProps) {
  const { ref, handlePointerMove, handlePointerLeave } = useMagnetic<HTMLSpanElement>({
    strength,
    maxOffsetPx,
  });

  return (
    <span
      ref={ref}
      className={cn("magnetic-wrap", className)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </span>
  );
}
