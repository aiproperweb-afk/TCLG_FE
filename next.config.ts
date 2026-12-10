import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 90 is used for photographs; 75 stays for everything else.
    qualities: [75, 90],
  },
};

export default nextConfig;
