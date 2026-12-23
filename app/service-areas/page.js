import ServiceAreas from '@/components/ServiceAreas';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

export const metadata = pageMetadata({
  title: 'AC Service Areas in Chhatarpur Extension, New Delhi (110074) | Hamra Airconditioner',
  description: 'Doorstep AC repair & servicing in Chhatarpur Extension, Chhatarpur, Sultanpur, Mehrauli, Andheria Mod and nearby areas (110074). Call 9810747428.',
  path: '/service-areas',
});

export default function ServiceAreasPage() {
  return (
    <>
      <section className="page-banner" style={{ background: 'linear-gradient(120deg, #0a2444 0%, #103d75 100%)' }}>
        <div className="container">
          <h1>Our Service Areas</h1>
          <p>Serving Chhatarpur Extension, Chhatarpur, Sultanpur, Mehrauli, Andheria Mod &amp; Nearby Areas (110074)</p>
        </div>
      </section>

      <ServiceAreas />

      <section className="hamra-cta-section">
        <div className="container">
          <div className="hamra-cta-banner">
            <div className="hamra-cta-left">
              <i className="fa-regular fa-calendar-check hamra-cta-icon" aria-hidden="true"></i>
              <div>
                <h2>Need Quick Service in New Delhi 110074?</h2>
                <p>Call {SITE_CONFIG.phoneDisplay} or book online for reliable doorstep AC &amp; appliance support.</p>
              </div>
            </div>
            <div className="hamra-cta-action" style={{ marginRight: 0, display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a href={SITE_CONFIG.phoneHref} className="hamra-btn-red">
                <i className="fa-solid fa-phone"></i> Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={getWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}, I want to check service availability in my area.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="hamra-btn-outline"
              >
                <i className="fa-brands fa-whatsapp"></i> WhatsApp Us
              </a>
              <Link href="/contact" className="hamra-btn-outline">
                Book Online
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
