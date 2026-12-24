import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/siteConfig';

export const metadata = pageMetadata({
  title: 'AC Brands We Service | O General, Voltas, LG, Daikin - Hamra Airconditioner',
  description: 'Multi-brand AC installation, repair, jet cleaning and gas refilling for O General, Voltas, LG, Daikin, Hitachi, Samsung, Blue Star, Carrier, Lloyd & Panasonic in Chhatarpur Extension, New Delhi (110074).',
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
    points: ['Tropical compressor diagnostics', 'R32 / R410A precision gas refill', 'High-pressure jet coil cleaning'],
  },
  {
    name: 'Voltas',
    slug: 'voltas',
    logo: '/brand-logos/voltas.svg',
    image: '/brands/voltas-ac.jpg',
    tag: 'All-Weather & Inverter',
    desc: 'Complete doorstep servicing, capacitor replacement, cooling repair, and jet wash for Voltas ACs.',
    points: ['Split & Window AC servicing', 'Capacitor, relay & fan motor fix', 'Copper flare & leak sealing'],
  },
  {
    name: 'LG',
    slug: 'lg',
    logo: '/brand-logos/lg.svg',
    image: '/brands/lg-ac.jpg',
    tag: 'Dual Inverter Specialist',
    desc: 'AI Dual Inverter PCB repair, error code diagnosis, and coil cleaning with genuine LG spares.',
    points: ['CH05 / CH10 / CH21 error fixes', 'Dual Inverter PCB & sensor care', 'Indoor water leak & drain flush'],
  },
  {
    name: 'Daikin',
    slug: 'daikin',
    logo: '/brand-logos/daikin.svg',
    image: '/brands/daikin-ac.jpg',
    tag: 'Inverter & VRV Experts',
    desc: 'Precision R32 gas charging, inverter board repair, and quiet airflow restoration for Daikin ACs.',
    points: ['Streamer & Inverter AC repair', 'VRV & cassette AC maintenance', 'Vacuuming & pure gas charging'],
  },
  {
    name: 'Hitachi',
    slug: 'hitachi',
    logo: '/brand-logos/hitachi.svg',
    image: '/brands/hitachi-ac.jpg',
    tag: 'Quadricool & Inverter',
    desc: 'Fast cooling diagnosis, thermistor sensor repair, and foam jet servicing for Hitachi AC models.',
    points: ['Thermistor & coil sensor service', 'Outdoor condenser deep rinse', 'Complete Split AC installation'],
  },
  {
    name: 'Samsung',
    slug: 'samsung',
    logo: '/brand-logos/samsung.svg',
    image: '/brands/samsung-ac.jpg',
    tag: 'WindFree & Digital Inverter',
    desc: 'Gentle WindFree deep cleaning, PCB repair, and drainage leak fixes across all Samsung AC units.',
    points: ['WindFree micro-hole cleaning', 'Digital Inverter PCB repair', 'Fridge & Washer repair too'],
  },
  {
    name: 'Blue Star',
    slug: 'blue-star',
    logo: '/brand-logos/bluestar.svg',
    image: '/brands/bluestar-ac.jpg',
    tag: 'Residential & Commercial',
    desc: 'Split, Window, Cassette, and 3-Phase Blue Star AC maintenance for homes, shops, and offices.',
    points: ['3-Phase & commercial AC repair', 'Precision temperature calibration', 'Annual seasonal checkups'],
  },
  {
    name: 'Carrier, Lloyd & More',
    slug: 'other-brands',
    logo: '/brand-logos/multibrand.svg',
    image: '/brands/other-ac.jpg',
    tag: 'All Major AC Brands',
    desc: 'Doorstep service for Carrier, Lloyd, Panasonic, Godrej, Whirlpool, Haier, and Mitsubishi ACs.',
    points: ['Split, Window & Inverter units', 'Building line copper piping', '24 Hours emergency support'],
  },
];

const ADDITIONAL_BRANDS = [
  {
    name: 'Carrier',
    logo: '/brand-logos/carrier.svg',
    category: 'Split & Cassette ACs',
    desc: 'Cooling coil descaling, gas refilling, and installation for Carrier residential and office ACs.',
  },
  {
    name: 'Lloyd',
    logo: '/brand-logos/lloyd.svg',
    category: 'Inverter & Window ACs',
    desc: 'Heavy-duty Lloyd AC servicing, PCB repair, blower motor care, and seasonal tune-ups.',
  },
  {
    name: 'Panasonic',
    logo: '/brand-logos/panasonic.svg',
    category: 'Smart Inverter & ACs',
    desc: 'Econavi & Wi-Fi Split AC diagnostics, jet foam wash, and quiet cooling restoration.',
  },
  {
    name: 'Mitsubishi',
    icon: 'fa-regular fa-snowflake',
    category: 'Heavy Duty & VRF ACs',
    desc: 'High-capacity Split, Multi-Split, and commercial VRF servicing with pressure testing.',
  },
  {
    name: 'Whirlpool',
    icon: 'fa-solid fa-temperature-low',
    category: 'AC, Fridge & Washer',
    desc: 'Doorstep cooling & electrical repair for Whirlpool ACs, double-door fridges, and washers.',
  },
  {
    name: 'Godrej',
    icon: 'fa-solid fa-wind',
    category: 'AC & Refrigerator',
    desc: 'Affordable servicing, thermostat replacement, and refrigerant charging for Godrej appliances.',
  },
  {
    name: 'Haier',
    icon: 'fa-solid fa-bolt',
    category: 'AC, Fridge & Washer',
    desc: 'Self-clean inverter AC maintenance, refrigerator cooling fixes, and washing machine repair.',
  },
  {
    name: 'IFB & Bosch',
    icon: 'fa-solid fa-screwdriver-wrench',
    category: 'Washing Machine & Oven',
    desc: 'Specialized front-load washer drum, drain pump, PCB, and microwave/OTG oven repair.',
  },
];

const BRAND_STANDARDS = [
  {
    icon: 'fa-solid fa-award',
    title: 'Genuine Brand Spares',
    desc: 'Original capacitors, sensors, fan motors, valves, and relays matched to your AC brand specifications.',
  },
  {
    icon: 'fa-solid fa-microchip',
    title: 'Inverter & PCB Diagnostics',
    desc: 'Brand-specific error code troubleshooting for O General, Voltas, LG, Daikin, Hitachi, and Samsung inverters.',
  },
  {
    icon: 'fa-solid fa-gauge-high',
    title: 'R32, R410A & R22 Gas Refilling',
    desc: 'Dry nitrogen leak testing, silver brazing, vacuuming, and exact-weight gas charging for peak cooling.',
  },
  {
    icon: 'fa-solid fa-building',
    title: 'Home, Office & 3-Phase Care',
    desc: 'Residential Split & Window units, building line copper piping, and commercial VRV / 3-Phase systems.',
  },
];

const WORKING_STEPS = [
  {
    icon: 'fa-regular fa-calendar-check',
    title: 'Share Brand & Issue',
    desc: 'Call 9810747428 or message on WhatsApp',
    isGreen: false,
  },
  {
    icon: 'fa-regular fa-user',
    title: 'Technician Visit',
    desc: 'Brand-trained technician arrives on time',
    isGreen: false,
  },
  {
    icon: 'fa-solid fa-screwdriver-wrench',
    title: 'Repair / Service',
    desc: 'Proper testing, genuine spares & clean work',
    isGreen: false,
  },
  {
    icon: 'fa-solid fa-check',
    title: 'Cooling Verified',
    desc: 'Full performance check & support',
    isGreen: true,
  },
];

const BRAND_FAQS = [
  {
    q: 'Do you repair all AC brands or only O General, Voltas, LG, and Daikin?',
    a: 'While O General, Voltas, LG, and Daikin are our most requested brands, we service and repair all major brands including Hitachi, Samsung, Blue Star, Carrier, Lloyd, Panasonic, Mitsubishi, Godrej, Haier, and Whirlpool.',
  },
  {
    q: 'Do your technicians carry brand-compatible spare parts?',
    a: 'Yes, our technicians stock genuine capacitors, sensors, flare nuts, drain hoses, fan motors, and refrigerant gases (R32, R410A, R22) for quick same-day doorstep repair.',
  },
  {
    q: 'Can you service commercial VRV, Cassette, and 3-Phase ACs of these brands?',
    a: 'Yes, we service residential Split and Window ACs as well as commercial VRV/VRF, Cassette, and 3-Phase systems for offices, shops, and buildings in New Delhi 110074.',
  },
  {
    q: 'Do you also repair Refrigerators, Washing Machines, and Ovens of LG, Samsung, Whirlpool, and IFB?',
    a: 'Yes! Along with AC installation, repair, and gas refilling, we provide doorstep repair for refrigerators, washing machines, and microwave/OTG ovens across all major appliance brands.',
  },
  {
    q: 'How can I book service for my AC brand in Chhatarpur Extension?',
    a: 'Click any brand card above, call 9810747428 / 8279753726, or message us on WhatsApp with your AC brand and locality in New Delhi 110074.',
  },
];

export default function BrandsPage() {
  return (
    <main>
      {/* Page Banner */}
      <section className="page-banner" style={{ background: 'linear-gradient(120deg, #0a2444 0%, #103d75 100%)' }}>
        <div className="container">
          <h1>Brands We Service</h1>
          <p>Trusted Doorstep Service for All Leading AC &amp; Appliance Brands in Chhatarpur Extension, New Delhi (110074)</p>
        </div>
      </section>

      {/* Top 8 AC Brands */}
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

          <div className="hamra-services-page-grid">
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
                  <h3 style={{ margin: '0 0 6px', fontSize: '19px', fontWeight: 800, color: 'var(--hamra-navy)' }}>
                    {brand.name} AC Service
                  </h3>
                  <p style={{ margin: '0 0 12px', fontSize: '13.5px', color: 'var(--hamra-muted)', lineHeight: 1.5 }}>
                    {brand.desc}
                  </p>
                  <ul className="hamra-service-checklist" style={{ flexGrow: 1 }}>
                    {brand.points.map((pt) => (
                      <li key={pt}>
                        <i className="fa-solid fa-circle-check"></i>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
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

      {/* More AC & Appliance Brands (8 cards - 4x2 grid) */}
      <section className="hamra-services-section" style={{ padding: '54px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>More AC &amp; Home Appliance Brands</h2>
            </div>
            <p className="hamra-heading-sub">
              Complete installation, repair, and maintenance across residential &amp; commercial appliance brands.
            </p>
          </div>

          <div className="hamra-services-page-grid">
            {ADDITIONAL_BRANDS.map((item) => (
              <div
                key={item.name}
                style={{
                  background: '#f5f9fe',
                  border: '1px solid #e1ebf5',
                  borderRadius: '14px',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: '0 6px 18px rgba(10, 36, 68, 0.04)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '12px' }}>
                  {item.logo ? (
                    <div style={{ background: '#ffffff', padding: '6px 10px', borderRadius: '8px', border: '1px solid #dce7f3' }}>
                      <img src={item.logo} alt={item.name} style={{ height: '24px', width: 'auto', display: 'block' }} />
                    </div>
                  ) : (
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: '#ffffff',
                        border: '1px solid #dce7f3',
                        color: 'var(--hamra-navy)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '18px',
                      }}
                    >
                      <i className={item.icon}></i>
                    </div>
                  )}
                  <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--hamra-red)' }}>
                    {item.category}
                  </span>
                </div>
                <h3 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 800, color: 'var(--hamra-navy)' }}>
                  {item.name}
                </h3>
                <p style={{ margin: '0 0 14px', fontSize: '13.5px', color: 'var(--hamra-muted)', lineHeight: 1.5, flexGrow: 1 }}>
                  {item.desc}
                </p>
                <a
                  href={getWhatsAppUrl(`Hello ${SITE_CONFIG.brandName}, I need service for my ${item.name} appliance.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hamra-btn-outline"
                  style={{ width: '100%', justifyContent: 'center', fontSize: '13.5px', padding: '9px 14px' }}
                >
                  <i className="fa-brands fa-whatsapp" style={{ color: '#1e9e5a' }}></i> Book {item.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-Brand Standards */}
      <section className="hamra-why-section" style={{ padding: '54px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Our Multi-Brand Service Standards</h2>
            </div>
            <p className="hamra-heading-sub">
              Every brand receives factory-grade care, accurate testing, and long-lasting repairs.
            </p>
          </div>

          <div className="hamra-services-page-grid">
            {BRAND_STANDARDS.map((std) => (
              <div
                key={std.title}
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
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: '#eef5fc',
                    color: 'var(--hamra-navy)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '20px',
                    marginBottom: '12px',
                  }}
                >
                  <i className={std.icon}></i>
                </div>
                <h3 style={{ margin: '0 0 8px', fontSize: '17.5px', fontWeight: 800, color: 'var(--hamra-navy)' }}>
                  {std.title}
                </h3>
                <p style={{ margin: 0, fontSize: '14px', color: 'var(--hamra-muted)', lineHeight: 1.55 }}>
                  {std.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Process */}
      <section className="hamra-process-section">
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>How Multi-Brand Booking Works</h2>
            </div>
            <p className="hamra-heading-sub">
              Quick doorstep dispatch across Chhatarpur Extension, Chhatarpur, Sultanpur, Mehrauli &amp; Andheria Mod.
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

      {/* Brand FAQs */}
      <section className="hamra-faq-section" style={{ padding: '54px 0' }}>
        <div className="container">
          <div className="hamra-heading-ruled">
            <div className="hamra-heading-line">
              <h2>Brands &amp; Service FAQs</h2>
            </div>
            <p className="hamra-heading-sub">
              Frequently asked questions about multi-brand AC &amp; appliance servicing.
            </p>
          </div>

          <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {BRAND_FAQS.map((item, idx) => (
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

      {/* Bottom CTA Banner */}
      <section className="hamra-cta-section">
        <div className="container">
          <div className="hamra-cta-banner">
            <i className="fa-regular fa-snowflake hamra-cta-watermark" aria-hidden="true"></i>
            <div className="hamra-cta-left">
              <i className="fa-regular fa-calendar-check hamra-cta-icon" aria-hidden="true"></i>
              <div>
                <h2>Need Service for Any AC Brand?</h2>
                <p>Call {SITE_CONFIG.phoneDisplay} / {SITE_CONFIG.secondaryPhoneDisplay} or book via WhatsApp for 24 Hours doorstep support in New Delhi 110074.</p>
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
