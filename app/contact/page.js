'use client';

import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

export default function Contact() {
  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();

    const name = document.getElementById('waName').value;
    const phone = document.getElementById('waPhone').value;
    const service = document.getElementById('waService').value;
    const message = document.getElementById('waMessage').value;

    let text = `Hello ${SITE_CONFIG.brandName}, I want to book a service.\n\n`;
    text += `*Name:* ${name}\n`;
    text += `*Phone:* ${phone}\n`;
    text += `*Service / Brand:* ${service}\n`;

    if (message) {
      text += `*Message:* ${message}`;
    }

    window.open(getWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <section className="page-banner" style={{ background: 'linear-gradient(120deg, #0a2444 0%, #103d75 100%)' }}>
        <div className="container">
          <h1>Contact Us</h1>
          <p>{SITE_CONFIG.address} • {SITE_CONFIG.hoursLabel}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="section-title text-center">
            <h2>Get In <span style={{ color: 'var(--hamra-red)' }}>Touch</span></h2>
            <p>Book certified AC &amp; home appliance service in Chhatarpur Extension, New Delhi (110074)</p>
          </div>

          <div className="contact-page-grid">
            <div className="contact-banner-form" style={{ background: '#fff', border: '1px solid #e1ebf5', boxShadow: '0 8px 24px rgba(10,36,68,0.06)' }}>
              <h3 style={{ color: 'var(--hamra-navy)', marginBottom: '10px', fontSize: '24px' }}>Book a Service</h3>
              <p style={{ color: 'var(--hamra-muted)', marginBottom: '26px', fontSize: '15px' }}>
                Send us a booking message via WhatsApp and our technician will contact you promptly.
              </p>

              <form id="contactPageForm" onSubmit={handleWhatsAppSubmit}>
                <div className="form-group">
                  <label htmlFor="waName">Full Name</label>
                  <input type="text" id="waName" placeholder="Enter your full name" required />
                </div>

                <div className="form-group">
                  <label htmlFor="waPhone">Phone Number</label>
                  <input type="tel" id="waPhone" placeholder="Enter your 10-digit mobile number" required />
                </div>

                <div className="form-group">
                  <label htmlFor="waService">Service / Appliance Required</label>
                  <select
                    id="waService"
                    defaultValue=""
                    style={{ width: '100%', padding: '12px 15px', border: '1px solid #d4e0ee', borderRadius: '8px', background: '#f8fbff', fontFamily: 'Inter', fontSize: '15px', color: 'var(--hamra-text)' }}
                    required
                  >
                    <option value="" disabled>Select Service or Appliance</option>
                    <option value="Split AC Installation & Repair">Split AC Installation &amp; Repair</option>
                    <option value="Window AC Installation & Repair">Window AC Installation &amp; Repair</option>
                    <option value="AC Service & Jet Cleaning">AC Service &amp; Jet Cleaning</option>
                    <option value="AC Gas Refilling">AC Gas Refilling</option>
                    <option value="Inverter & Full Split AC Service">Inverter &amp; Full Split AC Service</option>
                    <option value="Building Line Copper Piping">Building Line Copper Piping</option>
                    <option value="VRV & 3-Phase AC Repair">VRV &amp; 3-Phase AC Repair</option>
                    <option value="Refrigerator Repair & Service">Refrigerator Repair &amp; Service</option>
                    <option value="Washing Machine Repair & Service">Washing Machine Repair &amp; Service</option>
                    <option value="Oven Repair & Service">Oven Repair &amp; Service</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="waMessage">Issue Description (Optional)</label>
                  <textarea id="waMessage" placeholder="Briefly describe your AC or appliance issue..." rows="4"></textarea>
                </div>

                <button type="submit" className="hamra-btn-red" style={{ width: '100%', justifyContent: 'center' }}>
                  <i className="fa-brands fa-whatsapp" style={{ fontSize: '18px' }}></i> Book via WhatsApp
                </button>
              </form>
            </div>

            <div className="contact-info-card" style={{ background: 'var(--hamra-navy)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '24px', background: 'rgba(255, 255, 255, 0.08)', padding: '12px 16px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.12)' }}>
                <img src="/hamra/logo-mark-white.svg" alt={SITE_CONFIG.brandName} style={{ height: '42px', width: 'auto' }} />
                <div>
                  <h4 style={{ margin: 0, color: '#ffffff', fontSize: '18px', fontWeight: 800 }}>{SITE_CONFIG.brandName}</h4>
                  <p style={{ margin: '2px 0 0', color: 'rgba(255, 255, 255, 0.85)', fontSize: '12px' }}>Chhatarpur Extension, New Delhi - 110074</p>
                </div>
              </div>

              <h3 style={{ color: '#ffffff', marginBottom: '22px', fontSize: '21px' }}>Contact Information</h3>

              <div className="contact-detail-item">
                <i className="fa-solid fa-location-dot"></i>
                <div>
                  <h4>Our Address</h4>
                  <p>{SITE_CONFIG.address}</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <i className="fa-solid fa-user-tie"></i>
                <div>
                  <h4>Contact Person</h4>
                  <p>{SITE_CONFIG.ownerName}</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <i className="fa-solid fa-phone-volume"></i>
                <div>
                  <h4>Phone Numbers</h4>
                  <p>
                    <a href={SITE_CONFIG.phoneHref} style={{ color: 'inherit' }}>{SITE_CONFIG.phoneDisplay}</a>
                    {' / '}
                    <a href={SITE_CONFIG.secondaryPhoneHref} style={{ color: 'inherit' }}>{SITE_CONFIG.secondaryPhoneDisplay}</a>
                  </p>
                </div>
              </div>

              <div className="contact-detail-item">
                <i className="fa-solid fa-envelope"></i>
                <div>
                  <h4>Email Address</h4>
                  <p><a href={`mailto:${SITE_CONFIG.email}`} style={{ color: 'inherit' }}>{SITE_CONFIG.email}</a></p>
                </div>
              </div>

              <div className="contact-detail-item">
                <i className="fa-brands fa-instagram"></i>
                <div>
                  <h4>Instagram</h4>
                  <p>
                    <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}>
                      {SITE_CONFIG.instagramHandle}
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-detail-item">
                <i className="fa-regular fa-clock"></i>
                <div>
                  <h4>Service Hours</h4>
                  <p>{SITE_CONFIG.hoursLabel} (Monday - Sunday)</p>
                </div>
              </div>

              <div className="map-container">
                <iframe
                  title="Hamra Airconditioner Chhatarpur Extension New Delhi Location"
                  src="https://www.google.com/maps?q=Chhatarpur+Extension,+New+Delhi,+110074&output=embed"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
