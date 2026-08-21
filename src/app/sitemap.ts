import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://devkit-tools-nine.vercel.app';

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
