import type { MetadataRoute } from 'next';
import { absoluteUrl, indexing } from '@/lib/meta';
import { galleryOf, stories, photoUrl, tour } from '@/content/stories';
import { services } from '@/content/services';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexing) return [];

  function page(path: string, files: string[] = []) {
    const images = [...new Set(files)].map(file => absoluteUrl(photoUrl(file)));
    return { url: absoluteUrl(path), ...(images.length ? { images } : {}) };
  }

  return [
    page('/', ['hero-4151', 'hero-0377', 'cover', 'ts09', 'team-kaza']),
    page('/services/', services.map(service => service.photo[0])),
    page('/weddings/', ['garden']),
    page('/corporate/', ['ts22', ...galleryOf(tour).map(([file]) => file)]),
    page('/projects/', [...stories.map(story => story.cover[0]), tour.cover[0]]),
    ...stories.map(story => page('/projects/'+story.slug+'/', [
      story.cover[0], ...galleryOf(story).map(([file]) => file),
    ])),
    page('/reviews/'),
    page('/about/', ['ekaterina']),
    page('/contacts/'),
  ];
}
