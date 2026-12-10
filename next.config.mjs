/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/index.html', destination: '/', permanent: true }];
  }
};
export default nextConfig;
