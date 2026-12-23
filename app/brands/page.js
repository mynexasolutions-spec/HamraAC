import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

export const metadata = pageMetadata({
  title: 'AC Brands We Service | O General, Voltas, LG, Daikin - Hamra Airconditioner',
  description: 'Multi-brand AC installation, repair, jet cleaning and gas refilling for O General, Voltas, LG, Daikin, Hitachi, Samsung and Blue Star in Chhatarpur Extension, New Delhi.',
  path: '/brands',
});

const PRIMARY_BRANDS = [
  {
    name: 'O General',
    slug: 'o-general',
    logo: '/brand-logos/ogeneral.svg',
    image: '/brands/ogeneral-ac.jpg',
    tag: 'Heavy Duty & Tropical AC',
    desc: 'Split, Inverter, and heavy-duty O General AC installation, compressor care, and gas refilling.',
  },
  {
    name: 'Voltas',
    slug: 'voltas',
    logo: '/brand-logos/voltas.svg',
    image: '/brands/voltas-ac.jpg',
    tag: 'All-Weather & Inverter',
    desc: 'Complete doorstep servicing, capacitor replacement, cooling repair, and jet wash for Voltas ACs.',
  },
  {
    name: 'LG',
    slug: 'lg',
    logo: '/brand-logos/lg.svg',
    image: '/brands/lg-ac.jpg',
    tag: 'Dual Inverter Specialist',
    desc: 'AI Dual Inverter PCB repair, error code diagnosis, and coil cleaning with genuine LG spares.',
  },
  {
    name: 'Daikin',
    slug: 'daikin',
    logo: '/brand-logos/daikin.svg',
    image: '/brands/daikin-ac.jpg',
    tag: 'Inverter & VRV Experts',
    desc: 'Precision R32 gas charging, inverter board repair, and quiet airflow restoration for Daikin ACs.',
  },
  {
    name: 'Hitachi',
    slug: 'hitachi',
    logo: '/brand-logos/hitachi.svg',
    image: '/brands/hitachi-ac.jpg',
    tag: 'Quadricool & Inverter',
    desc: 'Fast cooling diagnosis, thermistor sensor repair, and foam jet servicing for Hitachi AC models.',
  },
  {
    name: 'Samsung',
    slug: 'samsung',
    logo: '/brand-logos/samsung.svg',
    image: '/brands/samsung-ac.jpg',
    tag: 'WindFree & Digital Inverter',
    desc: 'Gentle WindFree deep cleaning, PCB repair, and drainage leak fixes across all Samsung AC units.',
  },
  {
    name: 'Blue Star',
    slug: 'blue-star',
    logo: '/brand-logos/bluestar.svg',
    image: '/brands/bluestar-ac.jpg',
    tag: 'Residential & Commercial',
    desc: 'Split, Window, Cassette, and 3-Phase Blue Star AC maintenance for homes, shops, and offices.',
  },
  {
    name: 'Carrier, Lloyd & More',
    slug: 'other-brands',
    logo: '/brand-logos/multibrand.svg',
    image: '/brands/other-ac.jpg',
    tag: 'All Major AC Brands',
    desc: 'Doorstep service for Carrier, Lloyd, Panasonic, Godrej, Whirlpool, Haier, and Mitsubishi ACs.',
  },
];

export default function BrandsPage() {
  return (
    <main>
      <section className="page-banner" style={{ background: 'linear-gradient(120deg, #0a2444 0%, #103d75 100%)' }}>
        <div className="container">
          <h1>Brands We Service</h1>
          <p>Trusted Doorstep Service for All Leading AC Brands in Chhatarpur Extension, New Delhi (110074)</p>
        </div>
      </section>

      <section className="hamra-brands-section" style={{ padding: '56px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Top AC Brands</h2>
            </div>
            <p className="hamra-heading-sub">
              Select your AC brand to view dedicated services or book a doorstep visit.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '20px' }}>
            {PRIMARY_BRANDS.map((brand) => (
              <div
                key={brand.slug}
                style={{
                  background: '#ffffff',
                  border: '1px solid #e1ebf5',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  boxShadow: '0 6px 18px rgba(10, 36, 68, 0.05)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ position: 'relative', height: '175px', overflow: 'hidden' }}>
                  <img
                    src={brand.image}
                    alt={`${brand.name} AC Service`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      background: '#ffffff',
                      padding: '5px 10px',
                      borderRadius: '8px',
                      boxShadow: '0 2px 10px rgba(0,0,0,0.14)',
                    }}
                  >
                    <img src={brand.logo} alt={brand.name} style={{ height: '20px', width: 'auto', display: 'block' }} />
                  </div>
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '10px',
                      right: '10px',
                      background: 'rgba(10, 36, 68, 0.88)',
                      color: '#ffffff',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '999px',
                    }}
                  >
                    {brand.tag}
                  </span>
                </div>

                <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                  <h3 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 800, color: 'var(--hamra-navy)' }}>
                    {brand.name} AC Service
                  </h3>
                  <p style={{ margin: '0 0 16px', fontSize: '13.5px', color: 'var(--hamra-muted)', lineHeight: 1.5, flexGrow: 1 }}>
                    {brand.desc}
                  </p>
                  <Link
                    href={`/services/${brand.slug}`}
                    className="hamra-btn-red"
                    style={{ width: '100%', justifyContent: 'center', fontSize: '14px', padding: '10px 16px' }}
                  >
                    View {brand.name} Services
                  </Link>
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
                <h2>Need Service for Any AC Brand?</h2>
                <p>Call {SITE_CONFIG.phoneDisplay} or book via WhatsApp for 24 Hours doorstep support in New Delhi 110074.</p>
              </div>
            </div>
            <div className="hamra-cta-action" style={{ marginRight: 0, display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href={SITE_CONFIG.phoneHref} className="hamra-btn-red">
                <i className="fa-solid fa-phone"></i> Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={getWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}, I want to book AC service in New Delhi.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="hamra-btn-outline"
              >
                <i className="fa-brands fa-whatsapp" style={{ color: '#1e9e5a' }}></i> Book on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
