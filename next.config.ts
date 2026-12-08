import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  eslint: {
    // `npm run build` 직전에 `npm run lint`로 따로 검사한다 (CI 로그를 깔끔하게).
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
