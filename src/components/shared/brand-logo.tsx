import { Gauge } from "lucide-react";

import { SITE_CONFIG } from "@/constants/site-config";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  readonly className?: string;
}

export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <a
      className={cn("brand-lockup", className)}
      href="#beranda"
      aria-label={`${SITE_CONFIG.name} — beranda`}
    >
      <span className="brand-mark">
        <Gauge aria-hidden="true" />
      </span>
      <span className="brand-type">
        <strong>{SITE_CONFIG.name}</strong>
        <small>{SITE_CONFIG.tagline}</small>
      </span>
    </a>
  );
}
