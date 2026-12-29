// Static export so the site can be hosted on GitHub Pages.
// Set NEXT_PUBLIC_BASE_PATH=/acviss-design-system when building for the project page URL.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const nextConfig = {
  output: 'export',
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  transpilePackages: ['@acviss/react', '@acviss/icons', '@acviss/tokens'],
};
export default nextConfig;
