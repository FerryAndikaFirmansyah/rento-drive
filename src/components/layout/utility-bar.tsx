import { BadgePercent, Headphones, Phone, ShieldCheck } from "lucide-react";

import { SITE_CONFIG } from "@/constants/site-config";

export function UtilityBar() {
  return (
    <div className="utility-bar">
      <div className="site-container utility-content">
        <div className="utility-promises">
          <span>
            <Headphones aria-hidden="true" /> Dukungan Pelanggan 24/7
          </span>
          <span>
            <ShieldCheck aria-hidden="true" /> Gratis Pembatalan
          </span>
          <span>
            <BadgePercent aria-hidden="true" /> Jaminan Harga Terbaik
          </span>
        </div>
        <div className="utility-contact">
          <a href={SITE_CONFIG.phoneHref}>
            <Phone aria-hidden="true" /> {SITE_CONFIG.phoneDisplay}
          </a>
          <span className="currency-label">{SITE_CONFIG.currency}</span>
        </div>
      </div>
    </div>
  );
}
