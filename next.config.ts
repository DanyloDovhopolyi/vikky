import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compiler: {
    styledComponents: true,
  },
  images: {
    // All images are local (public/images), so no remote hosts are allowed.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
