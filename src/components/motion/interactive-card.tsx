import type { CSSProperties, ReactNode } from "react";

import { useInteractiveCard } from "@/hooks/use-interactive-card";
import { cn } from "@/lib/utils";

type InteractiveCardElement = "article" | "div";

interface InteractiveCardProps {
  readonly children: ReactNode;
  readonly as?: InteractiveCardElement;
  readonly className?: string;
  readonly enableTilt?: boolean;
  readonly enableSpotlight?: boolean;
  readonly maxTiltDeg?: number;
  readonly spotlightColor?: string;
}

/**
 * Kartu interaktif dengan efek spotlight kursor dan tilt 3D yang halus.
 */
export function InteractiveCard({
  children,
  as = "article",
  className,
  enableTilt = true,
  enableSpotlight = true,
  maxTiltDeg = 7,
  spotlightColor,
}: InteractiveCardProps) {
  const { ref, handlePointerMove, handlePointerLeave } = useInteractiveCard<HTMLElement>({
    enableTilt,
    enableSpotlight,
    maxTiltDeg,
  });

  const style: CSSProperties | undefined = spotlightColor
    ? ({ "--spotlight-color": spotlightColor } as CSSProperties)
    : undefined;

  const sharedProps = {
    className: cn("interactive-card", className),
    style,
    onPointerMove: handlePointerMove,
    onPointerLeave: handlePointerLeave,
  };

  const spotlightLayer = enableSpotlight ? (
    <span className="interactive-card-spotlight" aria-hidden="true" />
  ) : null;

  if (as === "div") {
    return (
      <div
        {...sharedProps}
        ref={(element) => {
          ref.current = element;
        }}
      >
        {spotlightLayer}
        {children}
      </div>
    );
  }

  return (
    <article
      {...sharedProps}
      ref={(element) => {
        ref.current = element;
      }}
    >
      {spotlightLayer}
      {children}
    </article>
  );
}
