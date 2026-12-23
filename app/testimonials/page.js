import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

export const metadata = pageMetadata({
  title: 'Customer Testimonials | Hamra Airconditioner Chhatarpur Extension, New Delhi',
  description: 'Read verified customer reviews for Hamra Airconditioner in Chhatarpur Extension, Chhatarpur, Sultanpur, Mehrauli and Andheria Mod, New Delhi (110074).',
  path: '/testimonials',
});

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

      <section className="hamra-testimonials-section" style={{ padding: '54px 0' }}>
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
                <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--hamra-navy)', borderTop: '1px solid #eef3f9', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                  <span>{review.service}</span>
                  <span style={{ color: 'var(--hamra-red)' }}>{review.area}</span>
                </div>
              </article>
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
                <h2>Experience Reliable Doorstep AC Care!</h2>
                <p>Call {SITE_CONFIG.phoneDisplay} or book online for prompt service in New Delhi 110074.</p>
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
