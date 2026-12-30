/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for AWS S3 + CloudFront hosting (see code/infra).
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
