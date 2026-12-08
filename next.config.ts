import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: "/profil.norman.png",
      },
      {
        pathname: "/gallery/**",
        search: "",
      },
      {
        pathname: "/certificates/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
