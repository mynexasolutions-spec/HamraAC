import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

export const metadata = pageMetadata({
  title: 'About Hamra Airconditioner | AC & Appliance Service in Chhatarpur Extension, New Delhi',
  description: 'Hamra Airconditioner (Mohd. Arbaz) provides AC installation, repair, servicing, gas refilling, copper piping and appliance repair in Chhatarpur Extension, New Delhi (110074). Call 9810747428.',
  path: '/about',
});

const WHY_ITEMS = [
  { icon: 'fa-regular fa-clock', label: 'Quick Response' },
  { icon: 'fa-solid fa-user-gear', label: 'Skilled Technicians' },
  { icon: 'fa-solid fa-indian-rupee-sign', label: 'Fair Pricing' },
  { icon: 'fa-solid fa-shield-halved', label: 'Quality Service' },
  { icon: 'fa-solid fa-headset', label: 'After-Service Support' },
];

const EXPERTISE_CARDS = [
  {
    icon: 'fa-solid fa-snowflake',
    title: 'Split & Window AC Service',
    desc: 'Installation, uninstallation, seasonal servicing, jet foam cleaning, and drainage leak repair for homes & offices.',
  },
  {
    icon: 'fa-solid fa-gauge-high',
    title: 'Gas Refilling & Leak Repair',
    desc: 'Nitrogen leak pressure testing, copper brazing, two-stage vacuuming, and pure R32 / R410A / R22 gas refilling.',
  },
  {
    icon: 'fa-solid fa-screwdriver-wrench',
    title: 'Building Line Copper Piping',
    desc: 'Underground and concealed copper piping layout, pressure checks, and insulation for new construction and renovations.',
  },
  {
    icon: 'fa-solid fa-bolt',
    title: 'VRV & 3-Phase AC Repair',
    desc: 'Commercial VRV/VRF systems, cassette units, and heavy-duty 3-Phase air conditioning diagnostics and maintenance.',
  },
  {
    icon: 'fa-solid fa-microchip',
    title: 'Inverter AC PCB Repair',
    desc: 'Error code troubleshooting, sensor calibration, fan motor fixes, and inverter board repairs across major brands.',
  },
  {
    icon: 'fa-solid fa-temperature-low',
    title: 'Refrigerator Repair & Service',
    desc: 'Single-door, double-door, and side-by-side refrigerator cooling, compressor, relay, and thermostat repairs.',
  },
  {
    icon: 'fa-solid fa-rotate',
    title: 'Washing Machine Service',
    desc: 'Front-load, top-load, and semi-automatic washing machine spin, drain pump, drum bearing, and PCB service.',
  },
  {
    icon: 'fa-solid fa-fire-burner',
    title: 'Oven & Microwave Repair',
    desc: 'Microwave and OTG oven magnetron, heating coil, touch panel, and power circuit repair at your doorstep.',
  },
];

const WORKING_STEPS = [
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

const BRAND_LIST = [
  { name: 'O General AC', slug: 'o-general', logo: '/brand-logos/ogeneral.svg' },
  { name: 'Voltas AC', slug: 'voltas', logo: '/brand-logos/voltas.svg' },
  { name: 'LG AC', slug: 'lg', logo: '/brand-logos/lg.svg' },
  { name: 'Daikin AC', slug: 'daikin', logo: '/brand-logos/daikin.svg' },
  { name: 'Hitachi AC', slug: 'hitachi', logo: '/brand-logos/hitachi.svg' },
  { name: 'Samsung AC', slug: 'samsung', logo: '/brand-logos/samsung.svg' },
  { name: 'Blue Star AC', slug: 'blue-star', logo: '/brand-logos/bluestar.svg' },
  { name: 'Carrier, Lloyd & More', slug: 'other-brands', logo: '/brand-logos/multibrand.svg' },
];

const ABOUT_FAQS = [
  {
    q: 'Where is Hamra Airconditioner located?',
    a: 'We are located at House Number F/74, Near Badi Masjid, Chhatarpur Extension, New Delhi - 110074, serving Chhatarpur, Sultanpur, Mehrauli, Andheria Mod, and nearby South Delhi localities.',
  },
  {
    q: 'Who leads the technical team at Hamra Airconditioner?',
    a: 'Our local service operations are led by Mohd. Arbaz (9810747428 / 8279753726), focusing on prompt response, honest pricing, and dependable repair quality.',
  },
  {
    q: 'Do you offer 24 Hours emergency AC repair?',
    a: 'Yes, we provide 24 Hours Service for urgent AC breakdowns, gas refilling, water leaks, and appliance repairs across Chhatarpur Extension and nearby areas (110074).',
  },
  {
    q: 'What appliances do you repair besides air conditioners?',
    a: 'In addition to Split, Window, Inverter, VRV, and 3-Phase ACs, we service Refrigerators, Washing Machines, and Microwave/OTG Ovens.',
  },
];

export default function About() {
  return (
    <main>
      <section className="page-banner" style={{ background: 'linear-gradient(120deg, #0a2444 0%, #103d75 100%)' }}>
        <div className="container">
          <h1>About {SITE_CONFIG.brandName}</h1>
          <p>Your Local AC &amp; Home Appliance Service Expert in Chhatarpur Extension, New Delhi (110074)</p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="hamra-about-section" style={{ paddingTop: '54px' }}>
        <div className="container">
          <div className="hamra-about-grid">
            <div className="hamra-about-photo">
              <img src="/hamra/about-outdoor-unit.jpg" alt="Hamra Airconditioner outdoor AC servicing" />
            </div>
            <div className="hamra-about-body">
              <span className="hamra-about-pill">About Us</span>
              <h2>Your Local AC Service Expert</h2>
              <p>
                {SITE_CONFIG.brandName} provides professional AC installation, repair, servicing and maintenance for homes, offices and commercial spaces in Chhatarpur Extension, New Delhi. Led by <strong>{SITE_CONFIG.ownerName}</strong>, we focus on quick service, quality work and complete customer satisfaction.
              </p>
              <p>
                In addition to Split AC, Window AC, Inverter AC, Building Line Copper Piping, and VRV / 3-Phase AC systems, our technicians also repair Refrigerators, Washing Machines, and Ovens with genuine parts and transparent pricing.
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
              <div style={{ marginTop: '24px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a href={SITE_CONFIG.phoneHref} className="hamra-btn-red">
                  <i className="fa-solid fa-phone"></i> Call Now: {SITE_CONFIG.phoneDisplay}
                </a>
                <a
                  href={getWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}, I would like to book an AC or appliance service.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hamra-btn-outline"
                >
                  <i className="fa-brands fa-whatsapp" style={{ color: '#1e9e5a' }}></i> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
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

      {/* What We Repair & Install (8 cards, 4x2 grid) */}
      <section className="hamra-services-section" style={{ padding: '54px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Complete AC &amp; Appliance Expertise</h2>
            </div>
            <p className="hamra-heading-sub">
              One trusted local team for residential cooling, commercial piping, and home appliances.
            </p>
          </div>

          <div className="hamra-services-page-grid">
            {EXPERTISE_CARDS.map((card) => (
              <div
                key={card.title}
                style={{
                  background: '#f5f9fe',
                  border: '1px solid #e1ebf5',
                  borderRadius: '14px',
                  padding: '22px',
                  boxShadow: '0 6px 18px rgba(10, 36, 68, 0.04)',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    background: '#ffffff',
                    border: '1px solid #dce7f3',
                    color: 'var(--hamra-navy)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '19px',
                    marginBottom: '12px',
                  }}
                >
                  <i className={card.icon}></i>
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '17.5px', fontWeight: 800, color: 'var(--hamra-navy)' }}>
                  {card.title}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--hamra-muted)', lineHeight: 1.55 }}>
                  {card.desc}
                </p>
              </div>
            ))}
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
            {WORKING_STEPS.map((step, idx) => (
              <div key={step.title} style={{ display: 'contents' }}>
                <div className="hamra-process-card">
                  <div className={`hamra-process-badge${step.isGreen ? ' is-green' : ''}`}>
                    <i className={step.icon}></i>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
                {idx < WORKING_STEPS.length - 1 && (
                  <div className="hamra-process-arrow" aria-hidden="true">
                    <i className="fa-solid fa-arrow-right"></i>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands We Service (8 cards, 4x2 grid) */}
      <section className="hamra-brands-section" style={{ padding: '48px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Brands We Service</h2>
            </div>
            <p className="hamra-heading-sub">Trusted doorstep care across all leading AC brands</p>
          </div>
          <div className="hamra-brands-grid">
            {BRAND_LIST.map((brand) => (
              <Link key={brand.slug} href={`/services/${brand.slug}`} className="hamra-brand-card" title={brand.name}>
                <img src={brand.logo} alt={brand.name} style={{ height: '36px', width: 'auto', maxWidth: '170px', objectFit: 'contain' }} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area Banner */}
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

      {/* About FAQs */}
      <section className="hamra-faq-section" style={{ padding: '54px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>About Hamra Airconditioner FAQs</h2>
            </div>
          </div>

          <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {ABOUT_FAQS.map((item, idx) => (
              <details key={item.q} className="hamra-faq-details" open={idx === 0}>
                <summary>
                  <span>{item.q}</span>
                  <i className="fa-solid fa-chevron-down"></i>
                </summary>
                <div className="hamra-faq-answer">{item.a}</div>
              </details>
            ))}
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
                <p>Call {SITE_CONFIG.phoneDisplay} / {SITE_CONFIG.secondaryPhoneDisplay} for 24 Hours doorstep service in New Delhi 110074.</p>
              </div>
            </div>
            <div className="hamra-cta-action" style={{ marginRight: 0, display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href={SITE_CONFIG.phoneHref} className="hamra-btn-red">
                <i className="fa-solid fa-phone"></i> Call {SITE_CONFIG.phoneDisplay}
              </a>
              <Link href="/contact" className="hamra-btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
