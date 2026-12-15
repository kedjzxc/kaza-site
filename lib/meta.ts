import type { Metadata } from "next";

export const siteUrl = process.env.SITE_URL?.trim().replace(/\/+$/, '');
export const indexing = !!siteUrl && process.env.ALLOW_INDEXING === 'true';

export function pageMeta(path: string, title: string, description: string, image = '/photos/cover.webp'): Metadata {
  return {
    title, description,
    ...(siteUrl ? {
      alternates: { canonical: path },
      openGraph: {
        type: 'website', locale: 'ru_BY', title, description,
        url: path, siteName: 'KAZA', images: [{ url: image }],
      }
    } : {}),
  };
}
