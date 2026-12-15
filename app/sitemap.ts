import type { MetadataRoute } from 'next';
import { indexing, siteUrl } from '@/lib/meta';
import { stories } from '@/content/stories';
export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexing || !siteUrl) return [];
  return ['/', '/projects/', '/about/', ...stories.map(s=>'/projects/'+s.slug+'/')].map(path=>({url:siteUrl+path}));
}
