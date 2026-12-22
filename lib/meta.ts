import type { Metadata } from 'next';
import type { PageInfo } from '@/content/pages';

const address = process.env.SITE_URL?.trim().replace(/\/+$/, '');
const githubPages = process.env.GITHUB_PAGES === 'true';
// Unconfigured local builds describe the intended site but must stay noindex.
const productionOrigin = 'https://kazaevent.by';
export const siteUrl = address || (githubPages ? 'https://kedjzxc.github.io/kaza-site' : productionOrigin);
export const indexing = !githubPages && process.env.ALLOW_INDEXING === 'true' && Boolean(address);
export const productionSite = indexing && siteUrl === productionOrigin;

if (indexing) {
  const url = new URL(siteUrl);
  if (url.protocol !== 'https:' || siteUrl !== url.origin) {
    throw new Error('Для индексации задайте SITE_URL в формате https://kazaevent.by');
  }
}

export function absoluteUrl(path: string) {
  return siteUrl + path;
}

export function shareImage({ card }: PageInfo) {
  return {
    url: absoluteUrl('/share/' + card.slug + '.jpg'),
    type: 'image/jpeg', width: 1200, height: 630, alt: card.alt,
  };
}

export function pageMeta(info: PageInfo): Metadata {
  const { path, title, description, draft } = info;
  const url = absoluteUrl(path);
  const image = shareImage(info);
  const canIndex = indexing && !draft;
  const share = path === '/' ? {
    title: 'KAZA | Свадьбы и события в Минске',
    description: 'Создаём события, где важное не обязано быть серьёзным. Свадьбы, семейные праздники и корпоративы с KAZA',
  } : { title, description };

  return {
    title, description,
    ...(canIndex ? { alternates: { canonical: url } } : {}),
    robots: canIndex
      ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } }
      : { index: false, follow: false },
    openGraph: {
      type: 'website', locale: 'ru_BY', siteName: 'KAZA Event Agency',
      ...share, url, images: [image],
    },
    twitter: { card: 'summary_large_image', ...share, images: [{ url: image.url, alt: image.alt }] },
  };
}
