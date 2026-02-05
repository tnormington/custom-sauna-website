import { Metadata } from 'next';

/**
 * Site-wide SEO configuration
 * Centralized configuration for consistent SEO across the site
 */

// Site constants
export const SITE_CONFIG = {
  name: 'Custom Sauna Co.',
  shortName: 'Custom Sauna',
  description:
    'Handcrafted outdoor dry saunas built with premium western red cedar. Custom designs, expert installation, and Finnish craftsmanship serving Dover, NH and the Seacoast region.',
  url: 'https://customsauna.com',
  locale: 'en_US',
  phone: '(603) 555-0123',
  email: 'info@customsauna.com',
  address: {
    street: '123 Main Street',
    city: 'Dover',
    state: 'NH',
    zip: '03820',
    country: 'US',
  },
  social: {
    facebook: 'https://facebook.com/customsaunaco',
    instagram: 'https://instagram.com/customsaunaco',
    pinterest: 'https://pinterest.com/customsaunaco',
  },
} as const;

// Default Open Graph image
export const DEFAULT_OG_IMAGE = {
  url: '/images/og-default.jpg',
  width: 1200,
  height: 630,
  alt: 'Custom Sauna Co. - Handcrafted Outdoor Dry Saunas',
};

/**
 * Default metadata for the entire site
 * Used in the root layout and as fallback values
 */
export const DEFAULT_METADATA: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.shortName} | Handcrafted Outdoor Dry Saunas`,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    'custom sauna',
    'outdoor sauna',
    'dry sauna',
    'cedar sauna',
    'sauna builder',
    'Finnish sauna',
    'backyard sauna',
    'sauna installation',
    'Dover NH',
    'Seacoast NH',
    'New Hampshire sauna',
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.locale,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.shortName} | Handcrafted Outdoor Dry Saunas`,
    description: SITE_CONFIG.description,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.shortName} | Handcrafted Outdoor Dry Saunas`,
    description: SITE_CONFIG.description,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  verification: {
    // Add verification tokens as needed
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
};

/**
 * Generate page-specific metadata with defaults
 * Use this to create metadata for individual pages while maintaining consistency
 */
export interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
  keywords?: string[];
  noIndex?: boolean;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
}

export function generatePageMetadata(options: PageMetadataOptions): Metadata {
  const {
    title,
    description,
    path = '',
    image,
    keywords = [],
    noIndex = false,
    type = 'website',
    publishedTime,
    modifiedTime,
  } = options;

  const pageUrl = `${SITE_CONFIG.url}${path}`;
  const ogImage = image
    ? {
        url: image.url.startsWith('http') ? image.url : `${SITE_CONFIG.url}${image.url}`,
        width: image.width || DEFAULT_OG_IMAGE.width,
        height: image.height || DEFAULT_OG_IMAGE.height,
        alt: image.alt || title,
      }
    : DEFAULT_OG_IMAGE;

  const allKeywords = [...(DEFAULT_METADATA.keywords as string[]), ...keywords];

  return {
    title,
    description,
    keywords: allKeywords,
    openGraph: {
      type,
      locale: SITE_CONFIG.locale,
      url: pageUrl,
      siteName: SITE_CONFIG.name,
      title,
      description,
      images: [ogImage],
      ...(type === 'article' && publishedTime && { publishedTime }),
      ...(type === 'article' && modifiedTime && { modifiedTime }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
    alternates: {
      canonical: pageUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : DEFAULT_METADATA.robots,
  };
}

/**
 * Generate JSON-LD structured data for local business
 */
export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      postalCode: SITE_CONFIG.address.zip,
      addressCountry: SITE_CONFIG.address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 43.1979,
      longitude: -70.8737,
    },
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 43.1979,
        longitude: -70.8737,
      },
      geoRadius: '50000',
    },
    priceRange: '$$$$',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:00',
        closes: '16:00',
      },
    ],
    sameAs: [
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.pinterest,
    ],
  };
}

/**
 * Generate JSON-LD structured data for a service
 */
export function generateServiceSchema(service: {
  name: string;
  description: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.name,
    provider: {
      '@type': 'LocalBusiness',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    description: service.description,
    areaServed: {
      '@type': 'State',
      name: 'New Hampshire',
    },
    ...(service.image && { image: service.image }),
  };
}

/**
 * Generate JSON-LD structured data for breadcrumbs
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE_CONFIG.url}${item.url}`,
    })),
  };
}

/**
 * Generate JSON-LD structured data for FAQ
 */
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
