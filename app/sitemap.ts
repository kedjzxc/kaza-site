import type { MetadataRoute } from 'next';
import { absoluteUrl, indexing } from '@/lib/meta';
import { stories, photoUrl, tour } from '@/content/stories';
import { services } from '@/content/services';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexing) return [];

  function page(path: string, files: string[] = []) {
    const images = [...new Set(files)].map(file => absoluteUrl(photoUrl(file)));
    return { url: absoluteUrl(path), ...(images.length ? { images } : {}) };
  }

  return [
    page('/', ['cover', 'ts09', 'yi32']),
    page('/services/', services.map(service => service.photo[0])),
    page('/weddings/', ['garden']),
    page('/corporate/', ['ts22','ts03','ts09','ts05','ts16','ts28','ts20','ts30','ts34','ts40','ts37']),
    page('/projects/', [...stories.map(story => story.cover[0]), tour.cover[0]]),
    ...stories.map(story => page('/projects/'+story.slug+'/', [
      story.cover[0], ...story.gallery.map(([file]) => file),
    ])),
    page('/reviews/'),
    page('/about/', ['yi30']),
    page('/contacts/'),
  ];
}
