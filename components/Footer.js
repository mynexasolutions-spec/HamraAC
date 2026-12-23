'use client';

import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function Footer() {
  return (
    <footer className="hamra-footer" id="contact-footer">
      <div className="container hamra-footer-grid">
        {/* Column 1: Brand */}
        <div className="hamra-footer-brand">
          <Link href="/" className="hamra-footer-logo">
            <img src="/hamra/logo-mark-white.svg" alt="Hamra Airconditioner" className="hamra-footer-mark" />
            <div className="hamra-footer-wordmark">
              <span>{SITE_CONFIG.brandFirst}</span>
              <span>{SITE_CONFIG.brandSecond}</span>
            </div>
          </Link>
        </div>

        {/* Column 2: Quick Links */}
        <div className="hamra-footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/brands">Brands</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/testimonials">Testimonials</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Our Services */}
        <div className="hamra-footer-col">
          <h4>Our Services</h4>
          <ul>
            <li><Link href="/services">AC Installation</Link></li>
            <li><Link href="/services">AC Repair</Link></li>
            <li><Link href="/services">AC Service</Link></li>
            <li><Link href="/services">AC Gas Refilling</Link></li>
            <li><Link href="/services">Appliance Repair</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact Us */}
        <div className="hamra-footer-col hamra-footer-contact">
          <h4>Contact Us</h4>
          <ul>
            <li>
              <i className="fa-solid fa-phone"></i>
              <span>
                <a href={SITE_CONFIG.phoneHref}>{SITE_CONFIG.phoneDisplay}</a>
                {' / '}
                <a href={SITE_CONFIG.secondaryPhoneHref}>{SITE_CONFIG.secondaryPhoneDisplay}</a>
              </span>
            </li>
            <li>
              <i className="fa-regular fa-envelope"></i>
              <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
            </li>
            <li>
              <i className="fa-brands fa-instagram"></i>
              <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer">
                {SITE_CONFIG.instagramHandle}
              </a>
            </li>
            <li className="hamra-footer-address">
              <i className="fa-solid fa-location-dot"></i>
              <span>{SITE_CONFIG.address}</span>
            </li>
          </ul>
        </div>

        {/* Column 5: 24 Hours Service */}
        <div className="hamra-footer-hours">
          <div className="hamra-hours-badge">
            <i className="fa-regular fa-clock"></i>
            <div>
              <strong>24 Hours</strong>
              <span>Service</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hamra-footer-bottom">
        <div className="container">
          <p>&copy; 2026 {SITE_CONFIG.brandName}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
