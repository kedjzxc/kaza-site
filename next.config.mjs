import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from 'next/constants.js';

const githubPages = process.env.GITHUB_PAGES === 'true';

/** @type {import('next').NextConfig} */
const config = {
  poweredByHeader: false,
  devIndicators: false,
  trailingSlash: true,
  output: 'export',
  basePath: githubPages ? '/kaza-site' : '',
  assetPrefix: githubPages ? '/kaza-site' : '',
  images: { unoptimized: true },
};
export default async function nextConfig(phase) {
  if (phase !== PHASE_DEVELOPMENT_SERVER && phase !== PHASE_PRODUCTION_BUILD) return config;
  const { preparePhotos } = await import('./scripts/photos.mjs');
  return {
    ...config,
    env: { KAZA_PHOTO_WIDTHS: JSON.stringify(await preparePhotos()) },
  };
}
