import type { NextConfig } from "next";

const WEDLY = "https://wedly.linking-labs.site";

// linking-labs.site used to serve Wedly itself, so couples may have shared
// links on this domain. Keep these redirects: without them those links break.
const WEDLY_PATHS = [
  "/thiep-cuoi/:path*",
  "/mau-thiep-cuoi/:path*",
  "/tao-thiep-cuoi/:path*",
  "/thiep-cua-toi",
  "/dang-nhap",
  "/dieu-khoan",
  "/bao-mat",
  // Wedly's only other English page. This site uses the rest of /en itself.
  "/en/templates",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Each language has its own root layout, so the 404 page needs one of its own.
  experimental: { globalNotFound: true },
  images: { qualities: [75, 90] },
  async redirects() {
    return WEDLY_PATHS.map((source) => ({
      source,
      destination: `${WEDLY}${source}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
