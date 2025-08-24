import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["res.cloudinary.com"], // allow cloudinary images
  },
};

export default nextConfig;
