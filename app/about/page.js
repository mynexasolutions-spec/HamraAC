import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

export const metadata = pageMetadata({
  title: 'About Hamra Airconditioner | AC & Appliance Service in Chhatarpur Extension, New Delhi',
  description: 'Hamra Airconditioner provides AC installation, repair, servicing, gas refilling and appliance repair in Chhatarpur Extension, New Delhi (110074). Call 9810747428.',
  path: '/about',
});

export default function About() {
  const brandList = [
    { name: 'O General AC', slug: 'o-general', logo: '/brand-logos/ogeneral.svg' },
    { name: 'Voltas AC', slug: 'voltas', logo: '/brand-logos/voltas.svg' },
    { name: 'LG AC', slug: 'lg', logo: '/brand-logos/lg.svg' },
    { name: 'Daikin AC', slug: 'daikin', logo: '/brand-logos/daikin.svg' },
    { name: 'Hitachi AC', slug: 'hitachi', logo: '/brand-logos/hitachi.svg' },
    { name: 'Samsung AC', slug: 'samsung', logo: '/brand-logos/samsung.svg' },
    { name: 'Blue Star AC', slug: 'blue-star', logo: '/brand-logos/bluestar.svg' },
  ];

  return (
    <>
      <section className="page-banner" style={{ background: 'linear-gradient(120deg, #0a2444 0%, #103d75 100%)' }}>
        <div className="container">
          <h1>About {SITE_CONFIG.brandName}</h1>
          <p>Your Local AC &amp; Home Appliance Service Expert in Chhatarpur Extension, New Delhi (110074)</p>
        </div>
      </section>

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
                {SITE_CONFIG.brandName} provides professional AC installation, repair, servicing and maintenance for homes, offices and commercial spaces in Chhatarpur Extension, New Delhi. We focus on quick service, quality work and complete customer satisfaction.
              </p>
              <p>
                In addition to Split AC, Window AC, and Inverter AC systems, our technicians also repair Refrigerators, Washing Machines, and Ovens with genuine parts and transparent pricing.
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

      <section className="hamra-brands-section">
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Brands We Service</h2>
            </div>
            <p className="hamra-heading-sub">Trusted doorstep care across all leading AC brands</p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center' }}>
            {brandList.map((brand) => (
              <Link
                key={brand.slug}
                href={`/services/${brand.slug}`}
                className="hamra-brand-card"
                style={{ minWidth: '170px', padding: '12px 22px' }}
              >
                <img src={brand.logo} alt={brand.name} style={{ height: '30px', width: 'auto' }} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
