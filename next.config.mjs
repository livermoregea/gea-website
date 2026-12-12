const leadershipPhotoOrigin = process.env.NEXT_PUBLIC_SUPABASE_URL;
const leadershipPhotoPattern = leadershipPhotoOrigin
  ? new URL("/storage/v1/object/public/leadership-photos/**", leadershipPhotoOrigin)
  : null;

/** @type {import('next').NextConfig} */
// Allow release verification to build without sharing a running dev server’s output.
const nextConfig = {
  distDir: process.env.GEA_NEXT_DIST_DIR || ".next",
  images: { remotePatterns: leadershipPhotoPattern ? [leadershipPhotoPattern] : [] },
  async rewrites() {
    return [{ source: "/acceptance:year(\\d{4})", destination: "/acceptance/:year" }];
  },
  async redirects() {
    return [
      { source: "/applications", destination: "/apply", permanent: true },
      { source: "/admin-portal-x7k9/forum", destination: "/admin-portal-x7k9", permanent: false },
    ];
  },
};
export default nextConfig;
