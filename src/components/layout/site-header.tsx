import { Menu } from "lucide-react";
import { useState } from "react";

import { Magnetic } from "@/components/motion/magnetic";
import { BrandLogo } from "@/components/shared/brand-logo";
import { NAV_LINKS } from "@/constants/site-config";

export function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  function handleToggleMobileMenu(): void {
    setIsMobileMenuOpen((isOpen) => !isOpen);
  }

  function handleCloseMobileMenu(): void {
    setIsMobileMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="site-container header-content">
        <BrandLogo />

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              className={`nav-link${index === 0 ? " nav-link-active" : ""}`}
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <Magnetic>
            <a className="button button-primary header-book" href="#booking">
              Pesan Sekarang
            </a>
          </Magnetic>
          <div className="mobile-menu">
            <button
              className="mobile-menu-toggle"
              type="button"
              aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav"
              onClick={handleToggleMobileMenu}
            >
              <Menu aria-hidden="true" />
            </button>
            {isMobileMenuOpen && (
              <nav id="mobile-nav" aria-label="Navigasi seluler" onClick={handleCloseMobileMenu}>
                {NAV_LINKS.map((link) => (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
