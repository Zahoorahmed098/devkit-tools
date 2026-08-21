import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://your-domain.vercel.app'; // Replace with your domain

  const routes = [
    '',
    '/tools/json-formatter',
    '/tools/base64',
    '/tools/jwt',
    '/tools/uuid',
    '/tools/diff-checker',
    '/tools/markdown',
    '/tools/case-converter',
    '/privacy',
    '/terms',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
