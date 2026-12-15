/** @type {import('next').NextConfig} */
const githubPages = process.env.GITHUB_PAGES === 'true';

const config = {
  poweredByHeader: false,
  devIndicators: false,
  trailingSlash: true,
  output: 'export',
  basePath: githubPages ? '/kaza-site' : '',
  assetPrefix: githubPages ? '/kaza-site' : '',
  images: { unoptimized: true },
};
export default config;
