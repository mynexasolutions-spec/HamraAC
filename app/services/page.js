import Link from 'next/link';
import ServiceAreas from '@/components/ServiceAreas';
import { pageMetadata, breadcrumbSchema } from '@/lib/seo';
import { brandDetails, SITE_URL } from './brandData';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

export const metadata = pageMetadata({
  title: 'Our Services | AC Installation, Repair, Gas Refilling & Appliance Service - Humra Airconditioner',
  description: 'Split AC, Window AC, Inverter AC, Building Line Copper Piping, VRV & 3-Phase AC, Refrigerator, Washing Machine & Oven repair in Chhatarpur Extension, New Delhi (110074). Call 9810747428.',
  path: '/services',
});

const servicesSchema = [
  breadcrumbSchema([
    { name: 'Home', path: '' },
    { name: 'Services', path: '/services' },
  ]),
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Services offered by Humra Airconditioner in New Delhi',
    itemListElement: Object.values(brandDetails).map((brand, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${brand.brand} AC Service & Repair`,
      url: `${SITE_URL}/services/${brand.slug}`,
    })),
  },
];

const CORE_SERVICES = [
  {
    title: 'Split AC',
    subtitle: 'Installation & Repair',
    image: '/hamra/service-split-ac.jpg',
    desc: 'Complete Split AC wall mounting, uninstallation, cooling repair, water leak fix, and high-pressure jet cleaning.',
    points: ['Indoor & outdoor bracket mounting', 'Water leakage & drain pipe cleaning', 'Compressor, capacitor & PCB repair'],
    waText: 'Hello Humra Airconditioner, I need Split AC Installation or Repair.',
  },
  {
    title: 'Window AC',
    subtitle: 'Installation & Repair',
    image: '/hamra/service-window-ac.jpg',
    desc: 'Doorstep Window AC fitting, servicing, blower & fan motor repair, thermostat check, and noise reduction.',
    points: ['Wooden/metal frame fitting & sealing', 'Blower wheel & condenser jet wash', 'Thermostat & fan motor replacement'],
    waText: 'Hello Humra Airconditioner, I need Window AC Installation or Repair.',
  },
  {
    title: 'Inverter & Full Split AC Service',
    subtitle: 'Jet Wash & Gas Refilling',
    image: '/hamra/service-inverter-ac.jpg',
    desc: 'Foam jet pump cleaning, nitrogen leak check, pure refrigerant gas refilling, and inverter PCB troubleshooting.',
    points: ['High-pressure jet pump foam wash', 'R32 / R410A / R22 gas refilling', 'Inverter error code & sensor repair'],
    waText: 'Hello Humra Airconditioner, I need Inverter & Full Split AC Service.',
  },
  {
    title: 'Refrigerator',
    subtitle: 'Repair & Service',
    image: '/hamra/service-fridge.jpg',
    desc: 'Single-door, double-door, and side-by-side fridge cooling repair, gas charging, compressor, and thermostat service.',
    points: ['Cooling failure & freezer frost fixes', 'Door gasket, relay & thermostat care', 'Compressor & refrigerant refilling'],
    waText: 'Hello Humra Airconditioner, I need Refrigerator Repair & Service.',
  },
  {
    title: 'Washing Machine',
    subtitle: 'Repair & Service',
    image: '/hamra/service-washer.jpg',
    desc: 'Front-load, top-load, and semi-automatic washing machine spin, drain, motor, and PCB repair at your doorstep.',
    points: ['Spinning, drain pump & water inlet fix', 'Drum bearing & vibration repair', 'Control panel & PCB troubleshooting'],
    waText: 'Hello Humra Airconditioner, I need Washing Machine Repair & Service.',
  },
  {
    title: 'Oven',
    subtitle: 'Repair & Service',
    image: '/hamra/service-oven.jpg',
    desc: 'Microwave and OTG oven heating coil, magnetron, touch panel, and power board repairs with genuine parts.',
    points: ['No-heating & magnetron replacement', 'Touchpad, relay & fuse repair', 'Turntable motor & door switch fix'],
    waText: 'Hello Humra Airconditioner, I need Oven Repair & Service.',
  },
  {
    title: 'AC Gas Refilling',
    subtitle: 'Cooling Restored',
    image: '/ac-gas-charging.jpg',
    cover: true,
    desc: 'Nitrogen leak pressure check, copper brazing, vacuuming, and pure R32 / R410A / R22 refrigerant refilling.',
    points: ['Nitrogen leak detection & sealing', 'Two-stage vacuuming before refill', 'Pure R32, R410A & R22 gas top-up'],
    waText: 'Hello Humra Airconditioner, I need AC Gas Refilling Service.',
  },
  {
    title: 'Copper Piping & VRV AC',
    subtitle: 'Commercial & 3-Phase',
    image: '/why-choose-ac.jpg',
    cover: true,
    desc: 'Concealed building line copper piping, flare connections, VRV/VRF servicing, and 3-Phase AC repairs.',
    points: ['Concealed building line copper piping', '3-Phase & commercial cassette AC care', 'Pressure testing & full insulation'],
    waText: 'Hello Humra Airconditioner, I need Copper Piping or VRV / 3-Phase AC Service.',
  },
];

const COMMON_PROBLEMS = [
  {
    icon: 'fa-regular fa-snowflake',
    title: 'AC Not Cooling / Warm Air',
    desc: 'Diagnosis of low refrigerant gas, choked filters, dirty condenser coils, or weak run capacitors to restore chilly cooling fast.',
  },
  {
    icon: 'fa-solid fa-droplet',
    title: 'Water Leaking Inside Room',
    desc: 'Complete drain line flushing, catch tray cleaning, and proper indoor unit tilt leveling to stop indoor water dripping.',
  },
  {
    icon: 'fa-solid fa-volume-high',
    title: 'Loud Noise & Vibration',
    desc: 'Fan blade balancing, blower bearing lubrication, and anti-vibration mounting pads for whisper-quiet indoor and outdoor units.',
  },
  {
    icon: 'fa-solid fa-gauge-high',
    title: 'Gas Leak & Ice Formation',
    desc: 'Dry nitrogen leak testing, silver-alloy copper brazing, deep vacuuming, and accurate refrigerant charging without leaks.',
  },
  {
    icon: 'fa-solid fa-microchip',
    title: 'Inverter PCB & Error Codes',
    desc: 'Troubleshooting blinking timer lights and display error codes across O General, Voltas, LG, Daikin, Hitachi, and Samsung ACs.',
  },
  {
    icon: 'fa-solid fa-plug-circle-exclamation',
    title: 'Power / MCB Tripping',
    desc: 'Safe inspection of compressor terminals, burnt wiring, contactor relays, and voltage protection to prevent frequent trips.',
  },
  {
    icon: 'fa-solid fa-wind',
    title: 'Bad Odor & Mold Buildup',
    desc: 'Deep foam jet sanitization of evaporator fins and blower wheel to remove dust, bacteria, and musty smells.',
  },
  {
    icon: 'fa-solid fa-fan',
    title: 'Low Airflow & Swing Flap Fault',
    desc: 'Blower motor repair, air filter replacement, and swing louver motor fixes for smooth, even room cooling.',
  },
];

const SPECIALIST_SERVICES = [
  {
    icon: 'fa-solid fa-screwdriver-wrench',
    title: 'Building Line Copper Piping',
    desc: 'Underground and concealed copper piping installation, pressure testing, insulation, and flare connections for new buildings and renovations.',
  },
  {
    icon: 'fa-solid fa-bolt',
    title: 'VRV & 3-Phase AC Repair',
    desc: 'Commercial VRV/VRF systems, cassette ACs, and 3-Phase heavy-duty air conditioning diagnosis, servicing, and maintenance.',
  },
  {
    icon: 'fa-regular fa-snowflake',
    title: 'AC Gas Refilling',
    desc: 'Complete nitrogen leak detection, copper brazing, vacuuming, and R32 / R410A / R22 gas refilling to restore full cooling.',
  },
  {
    icon: 'fa-solid fa-building-shield',
    title: 'Home & Office AMC',
    desc: 'Seasonal preventive checkups and scheduled jet servicing for homes, offices, clinics, and shops across Chhatarpur Extension.',
  },
];

const WORKING_STEPS = [
  {
    icon: 'fa-regular fa-calendar-check',
    title: 'Book a Service',
    desc: 'Call 9810747428 or message on WhatsApp anytime',
    isGreen: false,
  },
  {
    icon: 'fa-regular fa-user',
    title: 'Technician Visit',
    desc: 'Skilled technician reaches your doorstep on time',
    isGreen: false,
  },
  {
    icon: 'fa-solid fa-screwdriver-wrench',
    title: 'Service / Repair',
    desc: 'Thorough inspection, genuine parts & clean work',
    isGreen: false,
  },
  {
    icon: 'fa-solid fa-check',
    title: 'Complete & Support',
    desc: 'Cooling & performance test with after-service support',
    isGreen: true,
  },
];

const SERVICE_BRANDS = [
  { name: 'O General', slug: 'o-general', logo: '/brand-logos/ogeneral.svg' },
  { name: 'Voltas', slug: 'voltas', logo: '/brand-logos/voltas.svg' },
  { name: 'LG', slug: 'lg', logo: '/brand-logos/lg.svg' },
  { name: 'Daikin', slug: 'daikin', logo: '/brand-logos/daikin.svg' },
];

const SERVICE_FAQS = [
  {
    q: 'Do you provide doorstep service for both ACs and home appliances?',
    a: 'Yes, Humra Airconditioner provides doorstep installation, repair, and servicing for Split AC, Window AC, Inverter AC, Refrigerators, Washing Machines, and Ovens across Chhatarpur Extension and nearby areas (110074).',
  },
  {
    q: 'How long does AC servicing or installation usually take?',
    a: 'Standard Split or Window AC jet servicing takes 45 to 60 minutes. AC installation, uninstallation, or leak repair with gas refilling typically takes 60 to 90 minutes.',
  },
  {
    q: 'Do you also handle concealed copper piping and 3-Phase / VRV systems?',
    a: 'Yes, we undertake building line copper piping for new construction and renovations as well as VRV, cassette, and 3-Phase commercial AC repairs.',
  },
  {
    q: 'Which refrigerant gases do you use for AC gas refilling?',
    a: 'We refill genuine R32, R410A, and R22 refrigerants after performing a proper leak check and vacuum evacuation for long-lasting cooling.',
  },
  {
    q: 'Are your services available 24 hours?',
    a: 'Yes, we offer 24 Hours Service in Chhatarpur Extension, New Delhi (110074). You can call 9810747428 or 8279753726 anytime.',
  },
];

export default function Services() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />

      {/* Page Header */}
      <section className="page-banner" style={{ background: 'linear-gradient(120deg, #0a2444 0%, #103d75 100%)' }}>
        <div className="container">
          <h1>Our Services</h1>
          <p>Complete AC &amp; Home Appliance Solutions Under One Roof • Chhatarpur Extension, New Delhi (110074)</p>
        </div>
      </section>

      {/* Core Services Grid */}
      <section className="hamra-services-section" style={{ padding: '56px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>AC &amp; Appliance Services</h2>
            </div>
            <p className="hamra-heading-sub">
              24 Hours doorstep installation, repair, servicing, and gas refilling across New Delhi 110074.
            </p>
          </div>

          <div className="hamra-services-page-grid">
            {CORE_SERVICES.map((svc) => (
              <div
                key={svc.title}
                style={{
                  background: '#f5f9fe',
                  border: '1px solid #e1ebf5',
                  borderRadius: '14px',
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 6px 18px rgba(10, 36, 68, 0.05)',
                }}
              >
                <div
                  style={{
                    height: '185px',
                    background: '#ffffff',
                    borderRadius: '10px',
                    padding: svc.cover ? '0' : '12px',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '14px',
                  }}
                >
                  <img
                    src={svc.image}
                    alt={svc.title}
                    style={{ width: '100%', height: '100%', objectFit: svc.cover ? 'cover' : 'contain' }}
                  />
                </div>
                <span style={{ fontSize: '12.5px', fontWeight: 700, color: 'var(--hamra-red)', marginBottom: '4px' }}>
                  {svc.subtitle}
                </span>
                <h3 style={{ margin: '0 0 8px', fontSize: '20px', fontWeight: 800, color: 'var(--hamra-navy)' }}>
                  {svc.title}
                </h3>
                <p style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--hamra-muted)', lineHeight: 1.55 }}>
                  {svc.desc}
                </p>
                <ul className="hamra-service-checklist" style={{ flexGrow: 1 }}>
                  {svc.points.map((pt) => (
                    <li key={pt}>
                      <i className="fa-solid fa-circle-check"></i>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <a
                    href={getWhatsAppUrl(svc.waText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hamra-btn-red"
                    style={{ flex: 1, justifyContent: 'center', fontSize: '14px', padding: '10px 14px' }}
                  >
                    <i className="fa-brands fa-whatsapp"></i> Book Now
                  </a>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="hamra-btn-outline"
                    style={{ fontSize: '14px', padding: '10px 14px' }}
                  >
                    <i className="fa-solid fa-phone"></i> Call
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Problems We Fix */}
      <section className="hamra-why-section" style={{ padding: '54px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Common AC Problems We Fix</h2>
            </div>
            <p className="hamra-heading-sub">
              Fast, accurate doorstep troubleshooting for every cooling, leakage, electrical, and noise issue.
            </p>
          </div>

          <div className="hamra-services-page-grid">
            {COMMON_PROBLEMS.map((prob) => (
              <div
                key={prob.title}
                style={{
                  background: '#ffffff',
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
                    background: '#fff1f1',
                    color: 'var(--hamra-red)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '19px',
                    marginBottom: '12px',
                  }}
                >
                  <i className={prob.icon}></i>
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '17.5px', fontWeight: 800, color: 'var(--hamra-navy)' }}>
                  {prob.title}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--hamra-muted)', lineHeight: 1.55 }}>
                  {prob.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Piping & Commercial AC Expertise */}
      <section className="hamra-services-section" style={{ padding: '54px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Piping &amp; Commercial AC Expertise</h2>
            </div>
            <p className="hamra-heading-sub">
              Specialized solutions for homes, offices, buildings, and commercial setups.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '18px' }}>
            {SPECIALIST_SERVICES.map((item) => (
              <div
                key={item.title}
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
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: '#ffffff',
                    border: '1px solid #dce7f3',
                    color: 'var(--hamra-navy)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    marginBottom: '12px',
                  }}
                >
                  <i className={item.icon}></i>
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '17.5px', fontWeight: 800, color: 'var(--hamra-navy)' }}>
                  {item.title}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--hamra-muted)', lineHeight: 1.55 }}>
                  {item.desc}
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
            <p className="hamra-heading-sub">
              Simple, transparent 4-step doorstep service from booking to cooling verification.
            </p>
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

      {/* Brands We Service */}
      <section className="hamra-brands-section" style={{ padding: '48px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Brands We Service</h2>
            </div>
            <p className="hamra-heading-sub">
              Dedicated repair &amp; servicing for leading Split, Window, and Inverter AC brands.
            </p>
          </div>

          <div className="hamra-brands-grid">
            {SERVICE_BRANDS.map((b) => (
              <Link key={b.slug} href={`/services/${b.slug}`} className="hamra-brand-card" title={`${b.name} AC Service`}>
                <img src={b.logo} alt={b.name} style={{ height: '38px', width: 'auto', maxWidth: '170px', objectFit: 'contain' }} />
              </Link>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <Link href="/brands" className="hamra-btn-outline">
              View All Supported Brands
            </Link>
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="hamra-faq-section" style={{ padding: '54px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Service FAQs</h2>
            </div>
            <p className="hamra-heading-sub">
              Answers to common questions about AC installation, servicing, gas refilling, and appliance repairs.
            </p>
          </div>

          <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {SERVICE_FAQS.map((item, idx) => (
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

      {/* Service Areas */}
      <ServiceAreas />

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
              <a
                href={getWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}, I want to book an AC or appliance service.`)}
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
