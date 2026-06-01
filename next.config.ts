import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Local placeholder art ships as SVG. Optimizing SVGs is disabled by
    // default for safety; we only serve our OWN static assets here, so it is
    // safe to allow them. When you swap in real raster photos (jpg/webp/avif),
    // you can remove `dangerouslyAllowSVG` and `contentSecurityPolicy`.
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"],
    // To pull real photos from a CDN later, add the host here, e.g.:
    // remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
