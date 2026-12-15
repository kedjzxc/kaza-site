import type { MetadataRoute } from 'next';
import { indexing, siteUrl } from '@/lib/meta';
export default function robots(): MetadataRoute.Robots {
  return indexing ? { rules:{userAgent:'*',allow:'/',disallow:'/api/'}, sitemap: siteUrl+'/sitemap.xml' }
    : { rules:{userAgent:'*',disallow:'/'} };
}
