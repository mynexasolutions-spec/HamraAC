import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

export const metadata = pageMetadata({
  title: 'Customer Testimonials | Hamra Airconditioner Chhatarpur Extension, New Delhi',
  description: 'Read verified customer reviews for Hamra Airconditioner in Chhatarpur Extension, Chhatarpur, Sultanpur, Mehrauli and Andheria Mod, New Delhi (110074).',
  path: '/testimonials',
});

const TRUST_HIGHLIGHTS = [
  {
    icon: 'fa-solid fa-star',
    value: '4.9 / 5',
    label: 'Customer Satisfaction Rating',
  },
  {
    icon: 'fa-regular fa-clock',
    value: '24 Hours',
    label: 'Doorstep Emergency Support',
  },
  {
    icon: 'fa-solid fa-award',
    value: '100% Genuine',
    label: 'Spare Parts & Pure Gas',
  },
  {
    icon: 'fa-solid fa-location-dot',
    value: 'New Delhi 110074',
    label: 'Chhatarpur Extension & Nearby',
  },
];

const REVIEWS = [
  {
    name: 'Rohit Sharma',
    area: 'Chhatarpur Extension',
    service: 'Split AC Repair & Service',
    avatar: '/hamra/avatar-rohit.jpg',
    quote: '"Quick service and very professional team. My AC is working perfectly now."',
  },
  {
    name: 'Priya Gupta',
    area: 'Chhatarpur',
    service: 'AC Gas Refilling',
    avatar: '/hamra/avatar-priya.jpg',
    quote: '"On-time service, genuine parts and affordable pricing. Highly recommended!"',
  },
  {
    name: 'Imran Khan',
    area: 'Chhatarpur Extension',
    service: 'Split AC Installation',
    avatar: '/hamra/avatar-imran.jpg',
    quote: '"Best AC service in Chhatarpur Extension. Very reliable and friendly staff."',
  },
  {
    name: 'Amit Verma',
    area: 'Mehrauli',
    service: 'Jet Pump AC Cleaning',
    avatar: '/hamra/avatar-rohit.jpg',
    quote: '"Called Mohd. Arbaz for foam cleaning of two Split ACs. Very neat work with zero mess and strong cooling restored."',
  },
  {
    name: 'Neha Sharma',
    area: 'Sultanpur',
    service: 'Refrigerator & Washing Machine Repair',
    avatar: '/hamra/avatar-priya.jpg',
    quote: '"Fixed our fridge cooling issue and washing machine spin problem in a single visit. Fair pricing and polite technician."',
  },
  {
    name: 'Salman Ahmad',
    area: 'Andheria Mod',
    service: 'Inverter AC PCB & Gas Refill',
    avatar: '/hamra/avatar-imran.jpg',
    quote: '"Reached within an hour late evening. Properly checked for gas leaks before refilling. Dependable 24-hour service."',
  },
  {
    name: 'Vikas Malhotra',
    area: 'Neb Sarai',
    service: 'Window AC Installation & Repair',
    avatar: '/hamra/avatar-rohit.jpg',
    quote: '"Got our Window AC fitted cleanly and fan motor replaced. Very transparent rates with no surprise charges."',
  },
  {
    name: 'Pooja Nair',
    area: 'Vasant Kunj Border',
    service: 'Oven & Split AC Maintenance',
    avatar: '/hamra/avatar-priya.jpg',
    quote: '"Solved our microwave heating problem and serviced our bedroom AC on the same day. Courteous and skilled team."',
  },
  {
    name: 'Farhan Siddiqui',
    area: 'Maidan Garhi',
    service: 'Copper Piping & 3-Phase AC',
    avatar: '/hamra/avatar-imran.jpg',
    quote: '"Handled concealed copper piping and 3-Phase AC servicing for our office floor neatly and within schedule."',
  },
];

const POPULAR_CATEGORIES = [
  {
    icon: 'fa-solid fa-screwdriver-wrench',
    title: 'Split & Window AC Service',
    desc: 'Wall mounting, shifting, water leakage fixes, and foam jet cleaning trusted by families in 110074.',
  },
  {
    icon: 'fa-regular fa-snowflake',
    title: 'Gas Refilling & Leak Repair',
    desc: 'Nitrogen leak check, copper brazing, and R32 / R410A / R22 gas refilling with full cooling check.',
  },
  {
    icon: 'fa-solid fa-bolt',
    title: 'Copper Piping & VRV / 3-Phase',
    desc: 'Building line copper piping, cassette ACs, and commercial 3-Phase air conditioning maintenance.',
  },
  {
    icon: 'fa-solid fa-tools',
    title: 'Fridge, Washer & Oven Repair',
    desc: 'Same-day doorstep repair for refrigerators, washing machines, and microwave/OTG ovens.',
  },
];

export default function TestimonialsPage() {
  return (
    <main>
      <section className="page-banner" style={{ background: 'linear-gradient(120deg, #0a2444 0%, #103d75 100%)' }}>
        <div className="container">
          <h1>What Our Customers Say</h1>
          <p>Trusted by Homes, Offices &amp; Commercial Spaces in Chhatarpur Extension, New Delhi (110074)</p>
        </div>
      </section>

      {/* Trust Metrics */}
      <section className="hamra-services-section" style={{ padding: '44px 0 24px' }}>
        <div className="container">
          <div className="hamra-services-page-grid">
            {TRUST_HIGHLIGHTS.map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: '#f5f9fe',
                  border: '1px solid #e1ebf5',
                  borderRadius: '14px',
                  padding: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: '#ffffff',
                    border: '1px solid #dce7f3',
                    color: 'var(--hamra-red)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    flexShrink: 0,
                  }}
                >
                  <i className={stat.icon}></i>
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '19px', fontWeight: 800, color: 'var(--hamra-navy)', lineHeight: 1.2 }}>
                    {stat.value}
                  </strong>
                  <span style={{ fontSize: '13px', color: 'var(--hamra-muted)', fontWeight: 600 }}>
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 Customer Reviews */}
      <section className="hamra-testimonials-section" style={{ padding: '44px 0 54px' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Customer Testimonials</h2>
            </div>
            <p className="hamra-heading-sub">
              Real feedback from customers across Chhatarpur Extension, Chhatarpur, Sultanpur, Mehrauli &amp; Andheria Mod.
            </p>
          </div>

          <div className="hamra-testimonials-grid">
            {REVIEWS.map((review) => (
              <article key={`${review.name}-${review.area}`} className="hamra-testimonial-card">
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
                <p style={{ marginBottom: '12px' }}>{review.quote}</p>
                <div style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--hamra-navy)', borderTop: '1px solid #eef3f9', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px 10px' }}>
                  <span>{review.service}</span>
                  <span style={{ color: 'var(--hamra-red)' }}>{review.area}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Most Reviewed Services */}
      <section className="hamra-services-section" style={{ padding: '52px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Most Requested Services</h2>
            </div>
            <p className="hamra-heading-sub">
              Reliable doorstep AC &amp; home appliance support backed by honest pricing.
            </p>
          </div>

          <div className="hamra-services-page-grid">
            {POPULAR_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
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
                  <i className={cat.icon}></i>
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '17.5px', fontWeight: 800, color: 'var(--hamra-navy)' }}>
                  {cat.title}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--hamra-muted)', lineHeight: 1.55 }}>
                  {cat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area Card */}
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

      <section className="hamra-cta-section">
        <div className="container">
          <div className="hamra-cta-banner">
            <i className="fa-regular fa-snowflake hamra-cta-watermark" aria-hidden="true"></i>
            <div className="hamra-cta-left">
              <i className="fa-regular fa-calendar-check hamra-cta-icon" aria-hidden="true"></i>
              <div>
                <h2>Experience Reliable Doorstep AC Care!</h2>
                <p>Call {SITE_CONFIG.phoneDisplay} / {SITE_CONFIG.secondaryPhoneDisplay} or book online for prompt service in New Delhi 110074.</p>
              </div>
            </div>
            <div className="hamra-cta-action" style={{ marginRight: 0, display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href={SITE_CONFIG.phoneHref} className="hamra-btn-red">
                <i className="fa-solid fa-phone"></i> Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={getWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}, I would like to book an AC service.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="hamra-btn-outline"
              >
                <i className="fa-brands fa-whatsapp" style={{ color: '#1e9e5a' }}></i> Book via WhatsApp
              </a>
              <Link href="/contact" className="hamra-btn-outline">
                Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
