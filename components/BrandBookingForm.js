'use client';

import { useState } from 'react';
import { SERVICE_LOCALITIES } from '@/app/services/brandData';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

export default function BrandBookingForm({ brand }) {
  const brandName = brand?.brand || 'AC';
  const brandFullName = brand?.brandName || `${brandName} AC`;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceType: 'AC Service & Jet Cleaning',
    acType: 'Split AC (1.5 Ton)',
    locality: 'Chhatarpur Extension',
    customLocality: '',
    issue: '',
  });

  const [error, setError] = useState('');
  const [isRedirecting, setIsRedirecting] = useState(false);

  const serviceOptions = [
    'AC Service & Jet Cleaning',
    'AC Gas Refilling & Leak Repair',
    'AC Repair & Diagnosis',
    'AC Installation & Relocation',
    'Inverter PCB & Sensor Repair',
    'Water Dripping / Drainage Fix',
  ];

  const acTypes = [
    'Split AC (1.5 Ton)',
    'Split AC (1 Ton)',
    'Split AC (2 Ton)',
    'Inverter Split AC',
    'Window AC (1.5 Ton)',
    'Window AC (1 Ton)',
    'Cassette / Commercial AC',
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const cleanPhone = formData.phone.trim().replace(/\D/g, '');

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }

    if (!cleanPhone || cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const selectedArea =
      formData.locality === 'Other Area' && formData.customLocality.trim()
        ? formData.customLocality.trim()
        : formData.locality;

    let message = `Hello ${SITE_CONFIG.brandName}!\n`;
    message += `I want to book doorstep service for my *${brandFullName}* in New Delhi.\n\n`;
    message += `*Customer Details:*\n`;
    message += `• *Name:* ${trimmedName}\n`;
    message += `• *Mobile:* ${formData.phone.trim()}\n`;
    message += `• *Brand:* ${brandFullName}\n`;
    message += `• *AC Type:* ${formData.acType}\n`;
    message += `• *Service Required:* ${formData.serviceType}\n`;
    message += `• *Locality:* ${selectedArea}\n`;

    if (formData.issue.trim()) {
      message += `• *Problem Description:* ${formData.issue.trim()}\n`;
    }

    const whatsappUrl = getWhatsAppUrl(message);

    setIsRedirecting(true);

    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setIsRedirecting(false);
    }, 300);
  };

  return (
    <section className="brand-booking-section section-padding" id="brand-booking-form">
      <div className="container">
        <div className="section-title text-center" style={{ marginBottom: '32px' }}>
          <div className="booking-pill-badge">
            <i className="fa-brands fa-whatsapp"></i> Instant WhatsApp Doorstep Booking
          </div>
          <h2 style={{ marginTop: '10px' }}>
            Book <span style={{ color: 'var(--hamra-red)' }}>{brandName} AC</span> Service in New Delhi
          </h2>
          <p>
            Fill this quick form to book a skilled {brandName} technician in Chhatarpur Extension (110074) and nearby areas.
          </p>
        </div>

        <div className="brand-form-card">
          <div className="brand-form-header">
            <div className="brand-form-header-left">
              {brand?.logo && (
                <div className="brand-form-logo-box">
                  <img src={brand.logo} alt={`${brandName} Logo`} />
                </div>
              )}
              <div>
                <h3>{brandFullName} Doorstep Service Request</h3>
                <p>Quick response • Genuine {brandName} parts • Reliable support</p>
              </div>
            </div>
            <div className="brand-form-header-badge">
              <i className="fa-regular fa-clock"></i> 24 Hours Service
            </div>
          </div>

          <form onSubmit={handleSubmit} className="brand-booking-form-inner">
            {error && (
              <div className="brand-form-alert error">
                <i className="fa-solid fa-circle-exclamation"></i> {error}
              </div>
            )}

            {isRedirecting && (
              <div className="brand-form-alert success">
                <i className="fa-solid fa-circle-check"></i> Opening WhatsApp to connect with {SITE_CONFIG.brandName}...
              </div>
            )}

            <div className="form-fields-grid">
              <div className="form-group">
                <label htmlFor="customerName">
                  <i className="fa-solid fa-user"></i> Your Full Name <span className="req">*</span>
                </label>
                <input
                  type="text"
                  id="customerName"
                  name="name"
                  placeholder="e.g. Rohit Sharma"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="customerPhone">
                  <i className="fa-solid fa-phone"></i> Mobile Number (WhatsApp) <span className="req">*</span>
                </label>
                <input
                  type="tel"
                  id="customerPhone"
                  name="phone"
                  placeholder="e.g. 9810747428"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="serviceType">
                  <i className="fa-solid fa-wrench"></i> Service Needed
                </label>
                <div className="select-wrapper">
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <i className="fa-solid fa-chevron-down select-caret"></i>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="acType">
                  <i className="fa-solid fa-snowflake"></i> {brandName} AC Type
                </label>
                <div className="select-wrapper">
                  <select
                    id="acType"
                    name="acType"
                    value={formData.acType}
                    onChange={handleChange}
                  >
                    {acTypes.map((typ) => (
                      <option key={typ} value={typ}>{typ}</option>
                    ))}
                  </select>
                  <i className="fa-solid fa-chevron-down select-caret"></i>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="locality">
                  <i className="fa-solid fa-location-dot"></i> New Delhi Locality / Area
                </label>
                <div className="select-wrapper">
                  <select
                    id="locality"
                    name="locality"
                    value={formData.locality}
                    onChange={handleChange}
                  >
                    {SERVICE_LOCALITIES.map((loc) => (
                      <option key={loc} value={loc}>{loc}</option>
                    ))}
                    <option value="Other Area">Other Nearby Area (110074)</option>
                  </select>
                  <i className="fa-solid fa-chevron-down select-caret"></i>
                </div>
              </div>

              {formData.locality === 'Other Area' && (
                <div className="form-group">
                  <label htmlFor="customLocality">
                    <i className="fa-solid fa-map-pin"></i> Enter Your Locality / Landmark
                  </label>
                  <input
                    type="text"
                    id="customLocality"
                    name="customLocality"
                    placeholder="e.g. Near Badi Masjid, Chhatarpur Extension"
                    value={formData.customLocality}
                    onChange={handleChange}
                  />
                </div>
              )}

              <div className="form-group full-width">
                <label htmlFor="issue">
                  <i className="fa-solid fa-comment-dots"></i> AC Issue / Notes (Optional)
                </label>
                <textarea
                  id="issue"
                  name="issue"
                  rows="3"
                  placeholder={`Tell us the issue with your ${brandName} AC (e.g., Not cooling, water leaking, gas refilling...)`}
                  value={formData.issue}
                  onChange={handleChange}
                ></textarea>
              </div>
            </div>

            <div className="brand-form-submit-row">
              <button
                type="submit"
                className="btn btn-brand-whatsapp-submit"
                disabled={isRedirecting}
              >
                <i className="fa-brands fa-whatsapp"></i>
                <span>Book {brandName} Service via WhatsApp</span>
              </button>

              <div className="brand-form-guarantees">
                <span><i className="fa-solid fa-bolt" style={{ color: '#d11d22' }}></i> Quick Response</span>
                <span><i className="fa-solid fa-shield-halved" style={{ color: '#10B981' }}></i> Service Warranty</span>
                <span><i className="fa-solid fa-check-double" style={{ color: '#0284c7' }}></i> Genuine Parts</span>
                <span><i className="fa-solid fa-phone" style={{ color: '#0a2444' }}></i> Direct Call: <strong>{SITE_CONFIG.phoneDisplay}</strong></span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
