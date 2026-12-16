import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  turbopack: {
    root: process.cwd(),
  },
  // Meeticulous deployment: go.meeticulous.com exists for tracked links and the
  // dashboard, so the OpenReply homepage goes to our site and nothing is indexed.
  async redirects() {
    return [
      { source: "/", destination: "https://meeticulous.com", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
