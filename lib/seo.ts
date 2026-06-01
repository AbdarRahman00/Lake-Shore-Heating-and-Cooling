import { Metadata } from 'next';

interface SeoProps {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  noIndex?: boolean;
}

const DOMAIN = 'https://www.lakeshoreheatingandcooling.com';

export function getMetadata({
  title,
  description,
  path,
  ogType = 'website',
  noIndex = false,
}: SeoProps): Metadata {
  const canonicalUrl = `${DOMAIN}${path === '/' ? '' : path}`;
  const fullTitle = `${title} | Lake Shore Heating & Cooling`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: 'Lake Shore Heating & Cooling',
      locale: 'en_US',
      type: ogType,
      images: [
        {
          url: `${DOMAIN}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: 'Lake Shore Heating & Cooling - Premium HVAC Services in Nisswa, MN',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [`${DOMAIN}/images/og-image.jpg`],
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
