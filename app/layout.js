import "./globals.css";
import "./hamra.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/siteConfig";

const SITE_TITLE = "Hamra Airconditioner | AC Installation, Repair & Service in Chhatarpur Extension, New Delhi";
const SITE_DESCRIPTION = "Complete AC and home appliance services at your doorstep in Chhatarpur Extension, New Delhi (110074). Split AC, Window AC, Gas Refilling, Fridge, Washing Machine & Oven repair. Call 9810747428.";

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  applicationName: SITE_CONFIG.brandName,
  category: "Home Services",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    "Hamra Airconditioner",
    "AC service Chhatarpur Extension",
    "AC repair New Delhi 110074",
    "Split AC installation Chhatarpur",
    "AC gas refilling Mehrauli Sultanpur",
    "Window AC repair Andheria Mod",
    "Refrigerator Washing Machine Oven repair Chhatarpur",
  ],
  icons: {
    icon: [
      { url: '/hamra/logo-mark.svg?v=7', type: 'image/svg+xml' },
      { url: '/favicon.ico?v=7', sizes: 'any' },
    ],
    shortcut: ['/favicon.ico?v=7'],
    apple: [
      { url: '/apple-touch-icon.png?v=7', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.brandName,
    locale: "en_IN",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/hamra/hero-ac-tech.jpg',
        width: 1200,
        height: 675,
        alt: 'Hamra Airconditioner - AC Service & Repair Experts in New Delhi',
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/hamra/hero-ac-tech.jpg'],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE_CONFIG.brandName,
  description: SITE_DESCRIPTION,
  url: SITE_CONFIG.siteUrl,
  image: `${SITE_CONFIG.siteUrl}/hamra/hero-ac-tech.jpg`,
  logo: `${SITE_CONFIG.siteUrl}/hamra/logo-mark.svg`,
  telephone: "+919810747428",
  email: SITE_CONFIG.email,
  openingHours: "Mo-Su 00:00-23:59",
  address: {
    "@type": "PostalAddress",
    streetAddress: "House Number F/74, Near Badi Masjid, Chhatarpur Extension",
    addressLocality: "New Delhi",
    addressRegion: "Delhi",
    postalCode: "110074",
    addressCountry: "IN",
  },
  areaServed: SITE_CONFIG.serviceAreas,
  serviceType: [
    "AC Installation",
    "AC Repair",
    "AC Service",
    "AC Gas Refilling",
    "Refrigerator Repair",
    "Washing Machine Repair",
    "Oven Repair",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
