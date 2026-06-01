import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const DOMAIN = 'https://www.lakeshoreheatingandcooling.com';

  const routes = [
    '',
    '/about',
    '/services',
    '/heating',
    '/cooling',
    '/ductless',
    '/commercial',
    '/financing',
    '/service-areas',
    '/contact',
  ];

  const cities = [
    'nisswa',
    'brainerd',
    'baxter',
    'crosslake',
    'breezy-point',
    'crosby',
    'pequot-lakes',
  ];

  const sitemapEntries: MetadataRoute.Sitemap = [
    ...routes.map((route) => ({
      url: `${DOMAIN}${route}`,
      lastModified: new Date(),
      changeFrequency: (route === '' ? 'daily' : 'weekly') as 'daily' | 'weekly',
      priority: route === '' ? 1.0 : 0.8,
    })),
    ...cities.map((city) => ({
      url: `${DOMAIN}/service-areas/${city}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as 'weekly',
      priority: 0.64,
    })),
  ];

  return sitemapEntries;
}
