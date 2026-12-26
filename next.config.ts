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
  "/en/:path*",
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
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
