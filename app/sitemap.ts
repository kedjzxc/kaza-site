import type { MetadataRoute } from 'next';
import { indexing, siteUrl } from '@/lib/meta';
import { stories } from '@/content/stories';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexing || !siteUrl) return [];
  return ['/', '/projects/', '/about/', '/services/', '/contacts/', ...stories.map(s=>'/projects/'+s.slug+'/')].map(path=>({url:siteUrl+path}));
}
