/** @type {import('next').NextConfig} */
// Allow release verification to build without sharing a running dev server’s output.
const nextConfig = {
  distDir: process.env.GEA_NEXT_DIST_DIR || ".next",
  async rewrites() {
    return [{ source: "/acceptance:year(\\d{4})", destination: "/acceptance/:year" }];
  },
  async redirects() {
    return [{ source: "/applications", destination: "/apply", permanent: true }];
  },
};
export default nextConfig;
