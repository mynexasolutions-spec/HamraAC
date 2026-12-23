'use client';

import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

export default function ServiceAreas() {
  const hubs = [
    {
      title: 'Chhatarpur Extension (Base Hub - 110074)',
      badge: 'Rapid Arrival',
      icon: 'fa-solid fa-house-chimney',
      desc: 'Located at House Number F/74, Near Badi Masjid, Chhatarpur Extension for fast doorstep AC and appliance service.',
      areas: ['Chhatarpur Extension', 'Chhatarpur Enclave', 'JVTS Gardens', 'Chhatarpur Pahadi'],
    },
    {
      title: 'Chhatarpur & Mehrauli Belt',
      badge: 'Doorstep Service',
      icon: 'fa-solid fa-city',
      desc: 'Complete Split AC, Window AC, gas refilling and appliance repair across homes, offices and shops.',
      areas: ['Chhatarpur', 'Mehrauli', 'Qutab Institutional Area', 'Vasant Kunj Border'],
    },
    {
      title: 'Sultanpur & Andheria Mod',
      badge: 'Same-Day Visit',
      icon: 'fa-solid fa-map-location-dot',
      desc: 'Dedicated technician routes covering residential colonies, farmhouses and commercial spaces.',
      areas: ['Sultanpur', 'Andheria Mod', 'Mandi', 'Ghitorni'],
    },
    {
      title: 'Nearby South Delhi Areas (110074)',
      badge: '24 Hours Service',
      icon: 'fa-solid fa-location-crosshairs',
      desc: 'Reliable installation, servicing and emergency repair across nearby South Delhi localities.',
      areas: ['Neb Sarai', 'Maidan Garhi', 'Rajpur Khurd', 'Satbari'],
    },
  ];

  const allAreas = [
    'Chhatarpur Extension',
    'Chhatarpur',
    'Sultanpur',
    'Mehrauli',
    'Andheria Mod',
    'Neb Sarai',
    'Maidan Garhi',
    'Rajpur Khurd',
    'Satbari',
    'Mandi',
    'Ghitorni',
    'Nearby Areas (110074)',
  ];

  return (
    <section className="service-areas section-padding" id="service-areas">
      <div className="container">
        <div className="service-areas-header">
          <div className="service-area-pill">
            <i className="fa-solid fa-location-dot"></i> New Delhi 110074 &bull; 24 Hours Doorstep Service
          </div>
          <h2>Our <span style={{ color: 'var(--hamra-red)' }}>Service Areas</span> in New Delhi</h2>
          <p>
            Based at <strong>{SITE_CONFIG.address}</strong>, Hamra Airconditioner serves homes, offices and commercial spaces across Chhatarpur Extension and nearby localities.
          </p>
        </div>

        <div className="area-hubs-grid">
          {hubs.map((hub) => (
            <div key={hub.title} className="area-hub-card">
              <div className="area-hub-top">
                <div className="area-hub-icon">
                  <i className={hub.icon}></i>
                </div>
                <span className="area-hub-badge">
                  <i className="fa-solid fa-bolt"></i> {hub.badge}
                </span>
              </div>
              <h3>{hub.title}</h3>
              <p className="area-hub-desc">{hub.desc}</p>
              <div className="area-hub-tags">
                {hub.areas.map((area) => (
                  <span key={area} className="hub-tag">
                    <i className="fa-solid fa-check"></i> {area}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="area-cloud-box">
          <div className="area-cloud-header">
            <div>
              <h3><i className="fa-solid fa-map-pin" style={{ color: 'var(--hamra-red)' }}></i> Localities We Serve Daily (110074)</h3>
              <p>Click any locality to book a technician via WhatsApp or call us directly</p>
            </div>
            <a href={SITE_CONFIG.phoneHref} className="area-cloud-call-btn">
              <i className="fa-solid fa-phone"></i> {SITE_CONFIG.phoneDisplay}
            </a>
          </div>

          <div className="area-chips-grid">
            {allAreas.map((area) => (
              <a
                key={area}
                href={getWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}, I need doorstep AC/appliance service in ${area}, New Delhi.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="area-chip"
              >
                <i className="fa-solid fa-location-dot"></i>
                <span>{area}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
