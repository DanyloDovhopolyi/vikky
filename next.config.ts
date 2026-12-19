import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: lets a phone on the same Wi-Fi load the dev server by this
  // Mac's LAN IP (hot reload included). Has no effect on production builds.
  allowedDevOrigins: ["192.168.31.232"],
  compiler: {
    styledComponents: true,
  },
  images: {
    // All images are local (public/images), so no remote hosts are allowed.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
