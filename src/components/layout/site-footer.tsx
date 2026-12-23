import { Mail, MapPin, Phone } from "lucide-react";

import { ScrollReveal } from "@/components/motion/scroll-reveal";
import { BrandLogo } from "@/components/shared/brand-logo";
import { SOCIAL_LINKS } from "@/constants/landing-data";
import { FOOTER_LINK_GROUPS, SITE_CONFIG } from "@/constants/site-config";

export function SiteFooter() {
  return (
    <footer id="kontak" className="site-footer">
      <div className="site-container">
        <ScrollReveal variant="fade-up" delayMs={60}>
          <div className="footer-grid">
            <div className="footer-brand">
              <BrandLogo className="footer-brand-lockup" />
              <p>
                Perjalanan Anda adalah prioritas kami. Sewa mobil ideal dan jelajahi destinasi
                dengan nyaman bersama {SITE_CONFIG.name}.
              </p>
              <div className="social-icons" aria-label="Media sosial">
                {SOCIAL_LINKS.map(({ label, href, Icon }) => (
                  <a key={label} href={href} aria-label={label}>
                    <Icon aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.title} id={group.id} className="footer-column">
                <h2>{group.title}</h2>
                {group.links.map((link) => (
                  <a key={link.label} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            ))}

            <div className="footer-column footer-contact">
              <h2>Hubungi Kami</h2>
              <a href={SITE_CONFIG.phoneHref}>
                <Phone aria-hidden="true" /> {SITE_CONFIG.phoneDisplay}
              </a>
              <a href={SITE_CONFIG.emailHref}>
                <Mail aria-hidden="true" /> {SITE_CONFIG.email}
              </a>
              <p>
                <MapPin aria-hidden="true" /> {SITE_CONFIG.address}
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-up" delayMs={140}>
          <div className="footer-bottom">
            <p>
              © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.name} {SITE_CONFIG.tagline}. Hak cipta
              dilindungi.
            </p>
            <p>Menemani setiap perjalanan Anda dengan aman dan nyaman.</p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
