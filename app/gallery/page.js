'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

const GALLERY_DATA = [
  {
    src: '/hamra/hero-ac-tech.jpg?v=2',
    title: 'Split AC Servicing & Inspection',
    category: 'AC Service',
    desc: 'Doorstep Split AC cooling inspection and filter maintenance in Chhatarpur Extension.',
    pos: '88% 20%',
  },
  {
    src: '/hamra/about-outdoor-unit.jpg',
    title: 'Outdoor Condenser Installation',
    category: 'Installation',
    desc: 'Heavy-duty bracket mounting and outdoor unit servicing for homes and offices.',
    pos: 'center center',
  },
  {
    src: '/hamra/gallery-jetwash.jpg',
    title: 'High-Pressure Jet Foam Cleaning',
    category: 'AC Service',
    desc: 'Deep foam wash of indoor evaporator coils with waterproof catch bag protection.',
    pos: 'center center',
  },
  {
    src: '/hamra/gallery-gauges.jpg',
    title: 'AC Gas Refilling & Pressure Testing',
    category: 'Gas Refilling',
    desc: 'Accurate manifold pressure gauge testing and refrigerant top-up for peak cooling.',
    pos: 'center center',
  },
  {
    src: '/hamra/faq-split-ac.jpg',
    title: 'Clean Split AC Airflow Test',
    category: 'Installation',
    desc: 'Final cooling check and clean wall-mounted Split AC handover.',
    pos: 'center center',
  },
  {
    src: '/ac-installation.jpg',
    title: 'Precision Wall Bracket Leveling',
    category: 'Installation',
    desc: 'Accurate spirit-level alignment and copper line piping during Split AC installation.',
    pos: 'center center',
  },
  {
    src: '/ac-repair-clean.jpg',
    title: 'Indoor Blower & Coil Repair',
    category: 'AC Service',
    desc: 'Detailed internal diagnosis of cooling coils, wiring, and blower motor.',
    pos: 'center center',
  },
  {
    src: '/microwave-repair-clean.jpg',
    title: 'Oven & Home Appliance Repair',
    category: 'Appliances',
    desc: 'Component-level repair for ovens, refrigerators, and washing machines.',
    pos: 'center center',
  },
];

const CATEGORIES = ['All', 'AC Service', 'Installation', 'Gas Refilling', 'Appliances'];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeCategory);

  return (
    <main>
      <section className="page-banner" style={{ background: 'linear-gradient(120deg, #0a2444 0%, #103d75 100%)' }}>
        <div className="container">
          <h1>Our Work Gallery</h1>
          <p>Real AC Installation, Jet Cleaning, Gas Refilling &amp; Appliance Repair Work across New Delhi 110074</p>
        </div>
      </section>

      <section className="hamra-gallery-section" style={{ padding: '54px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Recent Service Work</h2>
            </div>
            <p className="hamra-heading-sub">
              Click any photo to view full size.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px', marginBottom: '28px' }}>
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '8px 18px',
                    borderRadius: '999px',
                    border: isSelected ? '1px solid #d11d22' : '1px solid #d4e0ee',
                    background: isSelected ? '#d11d22' : '#ffffff',
                    color: isSelected ? '#ffffff' : '#0a2444',
                    fontSize: '13.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
            {visibleItems.map((item) => (
              <div
                key={item.title}
                onClick={() => setLightboxItem(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxItem(item);
                  }
                }}
                style={{
                  background: '#f5f9fe',
                  border: '1px solid #e1ebf5',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 6px 18px rgba(10, 36, 68, 0.06)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ height: '195px', overflow: 'hidden', position: 'relative' }}>
                  <img
                    src={item.src}
                    alt={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: item.pos, display: 'block' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      background: 'rgba(10, 36, 68, 0.86)',
                      color: '#ffffff',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '999px',
                    }}
                  >
                    {item.category}
                  </span>
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <h3 style={{ margin: '0 0 4px', fontSize: '15.5px', fontWeight: 800, color: 'var(--hamra-navy)' }}>
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '13px', color: 'var(--hamra-muted)', lineHeight: 1.45 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="hamra-cta-section">
        <div className="container">
          <div className="hamra-cta-banner">
            <i className="fa-regular fa-snowflake hamra-cta-watermark" aria-hidden="true"></i>
            <div className="hamra-cta-left">
              <i className="fa-regular fa-calendar-check hamra-cta-icon" aria-hidden="true"></i>
              <div>
                <h2>Book Your AC Service Today!</h2>
                <p>Fast, reliable and affordable AC service at your doorstep in Chhatarpur Extension, New Delhi.</p>
              </div>
            </div>
            <div className="hamra-cta-action" style={{ marginRight: 0, display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href={SITE_CONFIG.phoneHref} className="hamra-btn-red">
                <i className="fa-solid fa-phone"></i> Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={getWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}, I saw your work gallery and want to book a service.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="hamra-btn-outline"
              >
                <i className="fa-brands fa-whatsapp" style={{ color: '#1e9e5a' }}></i> Book via WhatsApp
              </a>
              <Link href="/contact" className="hamra-btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {lightboxItem && (
        <div className="hamra-modal-backdrop" onClick={() => setLightboxItem(null)} role="dialog" aria-modal="true">
          <div className="hamra-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxItem.src} alt={lightboxItem.title} />
            <div className="hamra-lightbox-cap">
              <span>{lightboxItem.title}</span>
              <button
                type="button"
                className="hamra-mobile-close"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
