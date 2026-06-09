/** @type {import('next').NextConfig} */
const path = require("path");

const nextConfig = {
  // Fix turbopack workspace root detection
  turbopack: {
    root: path.resolve(__dirname),
  },

  // Enable React strict mode for development best practices
  reactStrictMode: true,

  // Security headers
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
