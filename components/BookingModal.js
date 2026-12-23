'use client';

import { useEffect, useState } from 'react';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

const SERVICE_OPTIONS = [
  'Split AC Installation & Repair',
  'Window AC Installation & Repair',
  'AC Service & Jet Cleaning',
  'AC Gas Refilling',
  'Inverter & Full Split AC Service',
  'Building Line Copper Piping',
  'VRV & 3-Phase AC Repair',
  'Refrigerator Repair & Service',
  'Washing Machine Repair & Service',
  'Oven Repair & Service',
];

export default function BookingModal({ isOpen, initialService, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceOverride, setServiceOverride] = useState(null);
  const [area, setArea] = useState('Chhatarpur Extension');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  const service = serviceOverride ?? initialService ?? SERVICE_OPTIONS[0];

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, '');
    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }

    let message = `Hello ${SITE_CONFIG.brandName}, I would like to book a service.\n\n`;
    message += `*Name:* ${cleanName}\n`;
    message += `*Phone:* ${phone.trim()}\n`;
    message += `*Service:* ${service}\n`;
    message += `*Area:* ${area}\n`;
    if (notes.trim()) {
      message += `*Details:* ${notes.trim()}\n`;
    }

    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="hamra-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="hamra-modal-title">
      <div className="hamra-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="hamra-modal-header">
          <div>
            <span className="hamra-modal-badge">24 Hours Doorstep Support</span>
            <h3 id="hamra-modal-title">Book Your AC &amp; Appliance Service</h3>
            <p>Serving Chhatarpur Extension, New Delhi (110074) &amp; nearby areas.</p>
          </div>
          <button type="button" className="hamra-modal-close" onClick={onClose} aria-label="Close booking dialog">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <form className="hamra-modal-form" onSubmit={handleSubmit}>
          {error && <div className="hamra-modal-error">{error}</div>}

          <div className="hamra-modal-grid">
            <div className="hamra-field">
              <label htmlFor="modalName">Your Name</label>
              <input
                id="modalName"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => { setName(e.target.value); setError(''); }}
                required
              />
            </div>

            <div className="hamra-field">
              <label htmlFor="modalPhone">Mobile Number</label>
              <input
                id="modalPhone"
                type="tel"
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setError(''); }}
                required
              />
            </div>
          </div>

          <div className="hamra-modal-grid">
            <div className="hamra-field">
              <label htmlFor="modalService">Service Needed</label>
              <select
                id="modalService"
                value={service}
                onChange={(e) => setServiceOverride(e.target.value)}
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div className="hamra-field">
              <label htmlFor="modalArea">Location / Area</label>
              <select
                id="modalArea"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              >
                {SITE_CONFIG.serviceAreas.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="hamra-field">
            <label htmlFor="modalNotes">Issue or Preferred Time (Optional)</label>
            <textarea
              id="modalNotes"
              rows={2}
              placeholder="e.g., Split AC not cooling, gas refilling, or urgent visit today"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="hamra-modal-actions">
            <button type="submit" className="hamra-btn-red">
              <i className="fa-brands fa-whatsapp"></i> Confirm via WhatsApp
            </button>
            <a href={SITE_CONFIG.phoneHref} className="hamra-btn-outline">
              <i className="fa-solid fa-phone"></i> Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
