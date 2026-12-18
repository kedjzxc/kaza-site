import type { MetadataRoute } from 'next';
import { absoluteUrl, indexing } from '@/lib/meta';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  // Даем роботам прочитать noindex на демонстрационных страницах
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    ...(indexing ? { sitemap: absoluteUrl('/sitemap.xml') } : {}),
  };
}
