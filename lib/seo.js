import { SITE_URL } from '@/app/services/brandData';
import { SITE_CONFIG } from '@/lib/siteConfig';

export function pageMetadata({ title, description, path }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: SITE_CONFIG.brandName,
      locale: 'en_IN',
      title,
      description,
      images: [{ url: '/hamra/hero-ac-tech.jpg', width: 1200, height: 675, alt: `${SITE_CONFIG.brandName} - AC & Appliance Service in New Delhi` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/hamra/hero-ac-tech.jpg'],
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
