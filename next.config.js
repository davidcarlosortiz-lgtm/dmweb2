/** @type {import('next').NextConfig} */
const nextConfig = {
  // Public Supabase keys — safe to embed (NEXT_PUBLIC = browser-exposed by design).
  // This guarantees they are available on any host without manual env var setup.
  env: {
    NEXT_PUBLIC_SUPABASE_URL: "https://icmrdacdosnlsiprdizb.supabase.co",
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
      "sb_publishable_Od5YD03TZP3oBLJAo19ASQ_9r0Og5lf",
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};
module.exports = nextConfig;
