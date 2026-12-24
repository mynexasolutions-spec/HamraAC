'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const cleanPath = pathname ? pathname.replace(/\/$/, '') || '/' : '/';
  const isHome = cleanPath === '/';
  const isServices = cleanPath === '/services' || cleanPath.startsWith('/services/');
  const isBrands = cleanPath === '/brands';
  const isGallery = cleanPath === '/gallery';
  const isTestimonials = cleanPath === '/testimonials';
  const isAbout = cleanPath === '/about';
  const isContact = cleanPath === '/contact';

  const navItems = [
    { label: 'Home', href: '/', active: isHome },
    { label: 'Services', href: '/services', active: isServices },
    { label: 'Brands', href: '/brands', active: isBrands },
    { label: 'Gallery', href: '/gallery', active: isGallery },
    { label: 'Testimonials', href: '/testimonials', active: isTestimonials },
    { label: 'About Us', href: '/about', active: isAbout },
    { label: 'Contact', href: '/contact', active: isContact },
  ];

  return (
    <header className="hamra-header">
      <div className="container hamra-header-inner">
        {/* Brand Logo */}
        <Link href="/" className="hamra-logo" onClick={() => setMenuOpen(false)}>
          <img
            src="/hamra/logo-mark.svg"
            alt="Hamra Airconditioner"
            className="hamra-logo-mark"
          />
          <span className="hamra-logo-text">
            <span className="hamra-logo-navy">{SITE_CONFIG.brandFirst}</span>
            <span className="hamra-logo-red">{SITE_CONFIG.brandSecond}</span>
          </span>
        </Link>

        {/* Right Side: Top Contact Bar + Bottom Nav Links */}
        <div className="hamra-header-right">
          <div className="hamra-top-utility">
            <div className="hamra-utility-item">
              <i className="fa-regular fa-clock"></i>
              <span>24 Hours<br />Service</span>
            </div>
            <span className="hamra-util-sep" aria-hidden="true"></span>
            <a href={`mailto:${SITE_CONFIG.email}`} className="hamra-utility-item">
              <i className="fa-regular fa-envelope"></i>
              <span>{SITE_CONFIG.email}</span>
            </a>
            <span className="hamra-util-sep" aria-hidden="true"></span>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hamra-utility-item"
            >
              <span className="hamra-insta-badge">
                <i className="fa-brands fa-instagram"></i>
              </span>
              <span>{SITE_CONFIG.instagramHandle}</span>
            </a>
            <a href={SITE_CONFIG.phoneHref} className="hamra-phone-pill">
              <i className="fa-solid fa-phone"></i>
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>
          </div>

          <nav className="hamra-desktop-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`hamra-nav-link${item.active ? ' is-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Actions & Menu Button */}
        <div className="hamra-mobile-controls">
          <a href={SITE_CONFIG.phoneHref} className="hamra-phone-pill hamra-phone-pill-sm">
            <i className="fa-solid fa-phone"></i>
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
          <button
            type="button"
            className="hamra-mobile-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className={menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="hamra-mobile-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />
      )}
      <aside className={`hamra-mobile-drawer${menuOpen ? ' open' : ''}`} aria-label="Mobile menu">
        <div className="hamra-mobile-drawer-head">
          <Link href="/" className="hamra-logo" onClick={() => setMenuOpen(false)}>
            <img src="/hamra/logo-mark.svg" alt="" className="hamra-logo-mark" />
            <span className="hamra-logo-text">
              <span className="hamra-logo-navy">{SITE_CONFIG.brandFirst}</span>
              <span className="hamra-logo-red">{SITE_CONFIG.brandSecond}</span>
            </span>
          </Link>
          <button
            type="button"
            className="hamra-mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <nav className="hamra-mobile-nav">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`hamra-mobile-link${item.active ? ' is-active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hamra-mobile-contact">
          <a href={SITE_CONFIG.phoneHref} className="hamra-btn-red" style={{ width: '100%', justifyContent: 'center' }}>
            <i className="fa-solid fa-phone"></i> Call Now: {SITE_CONFIG.phoneDisplay}
          </a>
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="hamra-mobile-meta"
          >
            <i className="fa-regular fa-envelope"></i> {SITE_CONFIG.email}
          </a>
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hamra-mobile-meta"
          >
            <i className="fa-brands fa-instagram"></i> {SITE_CONFIG.instagramHandle}
          </a>
        </div>
      </aside>
    </header>
  );
}
