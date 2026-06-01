import React from 'react';

// Common Business details
export const BUSINESS_DETAILS = {
  name: 'Lake Shore Heating & Cooling',
  phone: '(218) 656-0177',
  phoneFormatted: 'tel:+12186560177',
  address: {
    streetAddress: '7908 Co Rd 78',
    addressLocality: 'Nisswa',
    addressRegion: 'MN',
    postalCode: '56468',
    addressCountry: 'US',
  },
  geo: {
    latitude: '46.5294',
    longitude: '-94.2964',
  },
  rating: {
    ratingValue: '5.0',
    reviewCount: '148',
  },
  url: 'https://www.lakeshoreheatingandcooling.com',
  sameAs: [
    'https://www.facebook.com/lakeshoreheatingandcooling',
  ],
};

interface SchemaProps {
  data: Record<string, any>;
}

export function JsonLd({ data }: SchemaProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function getLocalBusinessSchema(city?: string) {
  const isSpecificCity = city && city !== 'Nisswa';
  const cityName = city || BUSINESS_DETAILS.address.addressLocality;
  
  return {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    'name': isSpecificCity ? `${BUSINESS_DETAILS.name} - ${cityName} Office` : BUSINESS_DETAILS.name,
    'url': isSpecificCity ? `${BUSINESS_DETAILS.url}/service-areas/${city.toLowerCase().replace(' ', '-')}` : BUSINESS_DETAILS.url,
    'telephone': BUSINESS_DETAILS.phone,
    'priceRange': '$$',
    'image': `${BUSINESS_DETAILS.url}/images/og-image.jpg`,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': BUSINESS_DETAILS.address.streetAddress,
      'addressLocality': cityName,
      'addressRegion': BUSINESS_DETAILS.address.addressRegion,
      'postalCode': BUSINESS_DETAILS.address.postalCode,
      'addressCountry': 'US',
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': BUSINESS_DETAILS.geo.latitude,
      'longitude': BUSINESS_DETAILS.geo.longitude,
    },
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': BUSINESS_DETAILS.rating.ratingValue,
      'reviewCount': BUSINESS_DETAILS.rating.reviewCount,
      'bestRating': '5',
      'worstRating': '1',
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '07:00',
        'closes': '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Saturday', 'Sunday'],
        'opens': '00:00',
        'closes': '23:59',
        'description': 'Emergency Services Available 24/7',
      }
    ],
  };
}

export function getServiceSchema(name: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    'serviceType': name,
    'provider': {
      '@type': 'HVACBusiness',
      'name': BUSINESS_DETAILS.name,
      'telephone': BUSINESS_DETAILS.phone,
      'url': BUSINESS_DETAILS.url,
    },
    'description': description,
    'areaServed': [
      { '@type': 'City', 'name': 'Nisswa' },
      { '@type': 'City', 'name': 'Brainerd' },
      { '@type': 'City', 'name': 'Baxter' },
      { '@type': 'City', 'name': 'Crosslake' },
      { '@type': 'City', 'name': 'Breezy Point' },
      { '@type': 'City', 'name': 'Crosby' },
      { '@type': 'City', 'name': 'Pequot Lakes' },
    ],
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': items.map((item, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': item.name,
      'item': `${BUSINESS_DETAILS.url}${item.url}`,
    })),
  };
}
