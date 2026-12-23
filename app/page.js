'use client';

import { useState } from 'react';
import Link from 'next/link';
import BookingModal from '@/components/BookingModal';
import { SITE_CONFIG } from '@/lib/siteConfig';

const QUICK_CATEGORIES = [
  {
    icon: 'fa-solid fa-screwdriver-wrench',
    title: 'AC Installation',
    sub: 'All Types',
    bookingValue: 'Split AC Installation & Repair',
  },
  {
    icon: 'fa-solid fa-gear',
    title: 'AC Repair',
    sub: 'Quick & Reliable',
    bookingValue: 'Split AC Installation & Repair',
  },
  {
    icon: 'fa-solid fa-spray-can-sparkles',
    title: 'AC Service',
    sub: 'Cleaning & Maintenance',
    bookingValue: 'AC Service & Jet Cleaning',
  },
  {
    icon: 'fa-regular fa-snowflake',
    title: 'AC Gas Refilling',
    sub: 'Cooling Restored',
    bookingValue: 'AC Gas Refilling',
  },
  {
    icon: 'fa-solid fa-tools',
    title: 'Other Appliances',
    sub: 'Fridge, Washing Machine, Oven',
    bookingValue: 'Refrigerator Repair & Service',
  },
];

const SERVICES = [
  {
    title: 'Split AC',
    sub: 'Installation & Repair',
    image: '/hamra/service-split-ac.jpg',
    bookingValue: 'Split AC Installation & Repair',
  },
  {
    title: 'Window AC',
    sub: 'Installation & Repair',
    image: '/hamra/service-window-ac.jpg',
    bookingValue: 'Window AC Installation & Repair',
  },
  {
    title: 'Refrigerator',
    sub: 'Repair & Service',
    image: '/hamra/service-fridge.jpg',
    bookingValue: 'Refrigerator Repair & Service',
  },
  {
    title: 'Washing Machine',
    sub: 'Repair & Service',
    image: '/hamra/service-washer.jpg',
    bookingValue: 'Washing Machine Repair & Service',
  },
  {
    title: 'Oven',
    sub: 'Repair & Service',
    image: '/hamra/service-oven.jpg',
    bookingValue: 'Oven Repair & Service',
  },
  {
    title: 'Inverter & Full Split AC Service',
    sub: '',
    image: '/hamra/service-inverter-ac.jpg',
    bookingValue: 'Inverter & Full Split AC Service',
  },
];

const WHY_ITEMS = [
  { icon: 'fa-regular fa-clock', label: 'Quick Response' },
  { icon: 'fa-solid fa-user-gear', label: 'Skilled Technicians' },
  { icon: 'fa-solid fa-indian-rupee-sign', label: 'Fair Pricing' },
  { icon: 'fa-solid fa-shield-halved', label: 'Quality Service' },
  { icon: 'fa-solid fa-headset', label: 'After-Service Support' },
];

const PROCESS_STEPS = [
  {
    icon: 'fa-regular fa-calendar-check',
    title: 'Book a Service',
    desc: 'Call or book online',
    isGreen: false,
  },
  {
    icon: 'fa-regular fa-user',
    title: 'Technician Visit',
    desc: 'At your location',
    isGreen: false,
  },
  {
    icon: 'fa-solid fa-screwdriver-wrench',
    title: 'Service / Repair',
    desc: 'Installation, repair or maintenance',
    isGreen: false,
  },
  {
    icon: 'fa-solid fa-check',
    title: 'Complete & Support',
    desc: 'Hassle-free service with support',
    isGreen: true,
  },
];

const BRAND_CARDS = [
  { name: 'O General', slug: 'o-general', logo: '/brand-logos/ogeneral.svg' },
  { name: 'Voltas', slug: 'voltas', logo: '/brand-logos/voltas.svg' },
  { name: 'LG', slug: 'lg', logo: '/brand-logos/lg.svg' },
  { name: 'Daikin', slug: 'daikin', logo: '/brand-logos/daikin.svg' },
];

const GALLERY_ITEMS = [
  {
    src: '/hamra/hero-ac-tech.jpg?v=2',
    alt: 'Hamra Airconditioner technician servicing Split AC',
    caption: 'Doorstep Split AC Servicing & Inspection',
    pos: '88% 20%',
  },
  {
    src: '/hamra/about-outdoor-unit.jpg',
    alt: 'Outdoor AC condenser installation',
    caption: 'Outdoor Unit Mounting & Maintenance',
    pos: 'center center',
  },
  {
    src: '/hamra/gallery-jetwash.jpg',
    alt: 'High pressure AC jet wash cleaning',
    caption: 'High-Pressure Jet Foam Cleaning',
    pos: 'center center',
  },
  {
    src: '/hamra/gallery-gauges.jpg',
    alt: 'AC gas pressure gauge check and refilling',
    caption: 'Precision AC Gas Refilling & Pressure Test',
    pos: 'center center',
  },
  {
    src: '/hamra/faq-split-ac.jpg',
    alt: 'Clean cooling Split AC unit',
    caption: 'Clean Installation & Fresh Airflow',
    pos: 'center center',
  },
];

const TESTIMONIALS = [
  {
    name: 'Rohit Sharma',
    avatar: '/hamra/avatar-rohit.jpg',
    quote: '"Quick service and very professional team. My AC is working perfectly now."',
  },
  {
    name: 'Priya Gupta',
    avatar: '/hamra/avatar-priya.jpg',
    quote: '"On-time service, genuine parts and affordable pricing. Highly recommended!"',
  },
  {
    name: 'Imran Khan',
    avatar: '/hamra/avatar-imran.jpg',
    quote: '"Best AC service in Chhatarpur Extension. Very reliable and friendly staff."',
  },
];

const FAQS = [
  {
    q: 'Do you provide home service?',
    a: 'Yes, we provide doorstep service for AC and home appliances in Chhatarpur Extension, New Delhi (110074) and nearby areas.',
  },
  {
    q: 'Which AC brands do you service?',
    a: 'We service and repair all major AC brands including O General, Voltas, LG, Daikin, Hitachi, Samsung, Blue Star, Carrier, Lloyd, and Panasonic.',
  },
  {
    q: 'How much time does a service take?',
    a: 'Regular AC servicing or jet cleaning typically takes 45 to 60 minutes, while installation or gas refilling takes around 60 to 90 minutes.',
  },
  {
    q: 'Do you provide AC installation?',
    a: 'Yes, we provide complete Split AC and Window AC installation, uninstallation, copper piping, and shifting with full leak and cooling checks.',
  },
  {
    q: 'Is there a warranty on service?',
    a: 'Yes, we offer a service warranty on repairs and genuine replacement parts so you get reliable, worry-free cooling.',
  },
];

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Split AC Installation & Repair');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState(null);

  const openBooking = (serviceName) => {
    setSelectedService(serviceName || 'Split AC Installation & Repair');
    setModalOpen(true);
  };

  return (
    <main>
      {/* Hero + 5-Column Category Strip */}
      <div className="hamra-hero-wrap">
        <section className="hamra-hero">
          <div className="hamra-hero-bg" aria-hidden="true" />
          <div className="hamra-hero-overlay" aria-hidden="true" />

          <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
            <div className="hamra-hero-content">
              <div className="hamra-hero-pill">AC Service &amp; Repair Experts</div>

              <h1 className="hamra-hero-title">
                <span>{SITE_CONFIG.brandFirst}</span>
                <span>{SITE_CONFIG.brandSecond}</span>
              </h1>

              <p className="hamra-hero-tagline">{SITE_CONFIG.tagline}</p>

              <p className="hamra-hero-desc">
                Complete AC and home appliance services at your doorstep with reliable, affordable and professional support.
              </p>

              <div className="hamra-hero-ctas">
                <a href={SITE_CONFIG.phoneHref} className="hamra-btn-red">
                  <i className="fa-solid fa-phone"></i>
                  <span>Call Now: {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  className="hamra-btn-outline"
                  onClick={() => openBooking('Split AC Installation & Repair')}
                >
                  <i className="fa-regular fa-calendar-check"></i>
                  <span>Book a Service</span>
                </button>
              </div>

              <div className="hamra-hero-trust">
                <div className="hamra-trust-badge">
                  <span className="hamra-trust-icon"><i className="fa-solid fa-bolt"></i></span>
                  <span>24 Hours<br />Service</span>
                </div>
                <div className="hamra-trust-badge">
                  <span className="hamra-trust-icon"><i className="fa-solid fa-shield-halved"></i></span>
                  <span>Trusted &amp;<br />Experienced</span>
                </div>
                <div className="hamra-trust-badge">
                  <span className="hamra-trust-icon"><i className="fa-solid fa-certificate"></i></span>
                  <span>Affordable<br />&amp; Transparent</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="container hamra-cat-bar-container">
          <div className="hamra-cat-bar">
            {QUICK_CATEGORIES.map((cat) => (
              <button
                key={cat.title}
                type="button"
                className="hamra-cat-item"
                onClick={() => openBooking(cat.bookingValue)}
              >
                <span className="hamra-cat-icon">
                  <i className={cat.icon}></i>
                </span>
                <span className="hamra-cat-text">
                  <strong>{cat.title}</strong>
                  <span>{cat.sub}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* About Us */}
      <section className="hamra-about-section" id="about">
        <div className="container">
          <div className="hamra-about-grid">
            <div className="hamra-about-photo">
              <img
                src="/hamra/about-outdoor-unit.jpg"
                alt="Outdoor AC condenser unit serviced by Hamra Airconditioner"
              />
            </div>

            <div className="hamra-about-body">
              <span className="hamra-about-pill">About Us</span>
              <h2>Your Local AC Service Expert</h2>
              <p>
                Hamra Airconditioner provides professional AC installation, repair, servicing and maintenance for homes, offices and commercial spaces in Chhatarpur Extension, New Delhi. We focus on quick service, quality work and complete customer satisfaction.
              </p>

              <div className="hamra-about-pillars">
                <div className="hamra-pillar">
                  <i className="fa-solid fa-users-gear"></i>
                  <span>Experienced<br />Technicians</span>
                </div>
                <div className="hamra-pillar">
                  <i className="fa-solid fa-award"></i>
                  <span>Genuine<br />Parts</span>
                </div>
                <div className="hamra-pillar">
                  <i className="fa-solid fa-house-circle-check"></i>
                  <span>Doorstep<br />Service</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="hamra-services-section" id="services">
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Our Services</h2>
            </div>
            <p className="hamra-heading-sub">
              Complete AC and home appliance solutions under one roof.
            </p>
          </div>

          <div className="hamra-services-grid">
            {SERVICES.map((svc) => (
              <div
                key={svc.title}
                className="hamra-service-card"
                onClick={() => openBooking(svc.bookingValue)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openBooking(svc.bookingValue);
                  }
                }}
              >
                <div className="hamra-service-img-box">
                  <img src={svc.image} alt={svc.title} />
                </div>
                <h3>{svc.title}</h3>
                {svc.sub && <p>{svc.sub}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Hamra Airconditioner? */}
      <section className="hamra-why-section">
        <div className="container">
          <div className="hamra-why-layout">
            <div className="hamra-why-intro">
              <h2>
                Why Choose
                <span>{SITE_CONFIG.brandName}?</span>
              </h2>
              <p>
                We are committed to providing fast, reliable and long-lasting AC and appliance services at your doorstep.
              </p>
            </div>

            <div className="hamra-why-cards">
              {WHY_ITEMS.map((item) => (
                <div key={item.label} className="hamra-why-card">
                  <i className={item.icon}></i>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Working Process */}
      <section className="hamra-process-section">
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Our Working Process</h2>
            </div>
          </div>

          <div className="hamra-process-grid">
            {PROCESS_STEPS.map((step, idx) => (
              <div key={step.title} style={{ display: 'contents' }}>
                <div className="hamra-process-card">
                  <div className={`hamra-process-badge${step.isGreen ? ' is-green' : ''}`}>
                    <i className={step.icon}></i>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
                {idx < PROCESS_STEPS.length - 1 && (
                  <div className="hamra-process-arrow" aria-hidden="true">
                    <i className="fa-solid fa-arrow-right"></i>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands We Service */}
      <section className="hamra-brands-section" id="brands">
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Brands We Service</h2>
            </div>
          </div>

          <div className="hamra-brands-grid">
            {BRAND_CARDS.map((b) => (
              <Link key={b.slug} href={`/services/${b.slug}`} className="hamra-brand-card" title={`${b.name} AC Service`}>
                <img src={b.logo} alt={b.name} style={{ height: '38px', width: 'auto', maxWidth: '170px', objectFit: 'contain' }} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Work Gallery */}
      <section className="hamra-gallery-section" id="gallery">
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Our Work Gallery</h2>
            </div>
          </div>

          <div className="hamra-gallery-grid">
            {GALLERY_ITEMS.map((item) => (
              <button
                key={item.caption}
                type="button"
                className="hamra-gallery-item"
                onClick={() => setLightboxItem(item)}
                title={item.caption}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  style={{ objectPosition: item.pos }}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Our Service Area Banner */}
      <section className="hamra-area-section">
        <div className="container">
          <div className="hamra-area-card">
            <div className="hamra-area-lead">
              <i className="fa-solid fa-location-dot hamra-pin-circle"></i>
              <div>
                <h3>Our Service Area</h3>
                <p>We proudly serve in and around Chhatarpur Extension, New Delhi.</p>
              </div>
            </div>

            <div className="hamra-area-list">
              {SITE_CONFIG.serviceAreas.map((area) => (
                <div key={area} className="hamra-area-item">
                  <i className="fa-solid fa-circle-check"></i>
                  <span>{area}</span>
                </div>
              ))}
            </div>

            <div className="hamra-area-pinbox">
              <i className="fa-solid fa-location-dot"></i>
              <div>
                <strong>{SITE_CONFIG.city}</strong>
                <span>{SITE_CONFIG.pincode}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Our Customers Say */}
      <section className="hamra-testimonials-section" id="testimonials">
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>What Our Customers Say</h2>
            </div>
          </div>

          <div className="hamra-testimonials-grid">
            {TESTIMONIALS.map((review) => (
              <article key={review.name} className="hamra-testimonial-card">
                <div className="hamra-testimonial-head">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="hamra-testimonial-avatar"
                  />
                  <div>
                    <h3>{review.name}</h3>
                    <div className="hamra-stars" aria-label="5 out of 5 stars">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </div>
                  </div>
                </div>
                <p>{review.quote}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (FAQs) */}
      <section className="hamra-faq-section" id="faqs">
        <div className="container">
          <div className="hamra-faq-grid">
            <div className="hamra-faq-photo">
              <img
                src="/hamra/faq-split-ac.jpg"
                alt="Split AC cooling efficiently in home"
              />
            </div>

            <div className="hamra-faq-right">
              <h2>Frequently Asked Questions (FAQs)</h2>

              <div className="hamra-faq-list">
                {FAQS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.q} className={`hamra-faq-item${isOpen ? ' is-open' : ''}`}>
                      <button
                        type="button"
                        className="hamra-faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                      >
                        <span>{item.q}</span>
                        <i className={`fa-solid ${isOpen ? 'fa-chevron-up' : 'fa-chevron-down'}`}></i>
                      </button>
                      {isOpen && (
                        <div className="hamra-faq-answer">
                          {item.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="hamra-cta-section">
        <div className="container">
          <div className="hamra-cta-banner">
            <i className="fa-regular fa-snowflake hamra-cta-watermark" aria-hidden="true"></i>

            <div className="hamra-cta-left">
              <i className="fa-regular fa-calendar-check hamra-cta-icon" aria-hidden="true"></i>
              <div>
                <h2>Book Your AC Service Today!</h2>
                <p>Fast, reliable and affordable AC service at your doorstep.</p>
              </div>
            </div>

            <div className="hamra-cta-action">
              <button
                type="button"
                className="hamra-btn-red"
                onClick={() => openBooking('Split AC Installation & Repair')}
              >
                <span>Book Now</span>
              </button>
            </div>

            <div className="hamra-cta-tech-wrap" aria-hidden="true">
              <img
                src="/hamra/cta-technician.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      <BookingModal
        key={selectedService}
        isOpen={modalOpen}
        initialService={selectedService}
        onClose={() => setModalOpen(false)}
      />

      {/* Gallery Lightbox */}
      {lightboxItem && (
        <div className="hamra-modal-backdrop" onClick={() => setLightboxItem(null)} role="dialog" aria-modal="true">
          <div className="hamra-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <img src={lightboxItem.src} alt={lightboxItem.alt} />
            <div className="hamra-lightbox-cap">
              <span>{lightboxItem.caption}</span>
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
