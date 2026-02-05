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
 * Includes business info, service area, hours, and aggregate rating
 */
export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_CONFIG.url}/#localbusiness`,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    image: `${SITE_CONFIG.url}/images/og-default.jpg`,
    logo: `${SITE_CONFIG.url}/icon.svg`,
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
    areaServed: [
      {
        '@type': 'City',
        name: 'Dover',
        containedInPlace: {
          '@type': 'State',
          name: 'New Hampshire',
        },
      },
      {
        '@type': 'City',
        name: 'Portsmouth',
        containedInPlace: {
          '@type': 'State',
          name: 'New Hampshire',
        },
      },
      {
        '@type': 'City',
        name: 'Rochester',
        containedInPlace: {
          '@type': 'State',
          name: 'New Hampshire',
        },
      },
      {
        '@type': 'GeoCircle',
        geoMidpoint: {
          '@type': 'GeoCoordinates',
          latitude: 43.1979,
          longitude: -70.8737,
        },
        geoRadius: '80000',
      },
    ],
    priceRange: '$$$$',
    currenciesAccepted: 'USD',
    paymentAccepted: 'Cash, Credit Card, Check',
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
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '47',
      bestRating: '5',
      worstRating: '1',
    },
    sameAs: [
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.pinterest,
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Custom Sauna Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Sauna Design & Build',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sauna Installation',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sauna Consultation',
          },
        },
      ],
    },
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

/**
 * Product schema interface for sauna offerings
 */
export interface ProductSchemaOptions {
  name: string;
  description: string;
  image?: string;
  sku?: string;
  brand?: string;
  category?: string;
  priceRange?: {
    minPrice: number;
    maxPrice: number;
  };
  features?: readonly string[];
  material?: string;
}

/**
 * Generate JSON-LD structured data for a Product (sauna offering)
 */
export function generateProductSchema(product: ProductSchemaOptions) {
  const {
    name,
    description,
    image,
    sku,
    brand = SITE_CONFIG.name,
    category = 'Outdoor Saunas',
    priceRange,
    features,
    material,
  } = product;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    brand: {
      '@type': 'Brand',
      name: brand,
    },
    category,
    ...(image && { image: image.startsWith('http') ? image : `${SITE_CONFIG.url}${image}` }),
    ...(sku && { sku }),
    ...(material && { material }),
    ...(features && {
      additionalProperty: features.map((feature) => ({
        '@type': 'PropertyValue',
        name: 'Feature',
        value: feature,
      })),
    }),
    ...(priceRange && {
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'USD',
        lowPrice: priceRange.minPrice,
        highPrice: priceRange.maxPrice,
        offerCount: 1,
        availability: 'https://schema.org/InStock',
        seller: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
        },
      },
    }),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '47',
      bestRating: '5',
      worstRating: '1',
    },
    manufacturer: {
      '@type': 'Organization',
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}

/**
 * Sauna product data for use in schemas
 */
export const SAUNA_PRODUCTS = {
  cedarSauna: {
    name: 'Custom Cedar Outdoor Sauna',
    description:
      'Handcrafted outdoor dry sauna built with premium western red cedar. Features authentic Finnish design, efficient heating, and custom sizing to fit your space.',
    category: 'Outdoor Dry Saunas',
    material: 'Western Red Cedar',
    priceRange: { minPrice: 8000, maxPrice: 25000 },
    features: [
      'Premium Western Red Cedar Construction',
      'Custom Size & Design',
      'Finnish-Style Heating System',
      'Weather-Resistant Exterior',
      'Professional Installation Included',
    ],
  },
  barrelSauna: {
    name: 'Barrel Sauna',
    description:
      'Traditional barrel-style outdoor sauna with efficient heat circulation and classic Nordic design. Available in multiple sizes.',
    category: 'Outdoor Dry Saunas',
    material: 'Western Red Cedar',
    priceRange: { minPrice: 6000, maxPrice: 15000 },
    features: [
      'Traditional Barrel Design',
      'Efficient Heat Circulation',
      'Space-Saving Footprint',
      'Pre-Cut Assembly Options',
      'Multiple Size Options',
    ],
  },
  customBuild: {
    name: 'Fully Custom Sauna Build',
    description:
      'Completely bespoke outdoor sauna designed and built to your exact specifications. From concept to completion, tailored to your vision.',
    category: 'Custom Outdoor Saunas',
    material: 'Premium Cedar or Custom Wood Selection',
    priceRange: { minPrice: 15000, maxPrice: 50000 },
    features: [
      'Fully Custom Design',
      'Premium Material Selection',
      'Architectural Integration',
      'Advanced Heating Options',
      'Luxury Finishes Available',
    ],
  },
} as const;

/**
 * Generate product schemas for all sauna offerings
 */
export function generateAllProductSchemas() {
  return Object.values(SAUNA_PRODUCTS).map((product) => generateProductSchema(product));
}
