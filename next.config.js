const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ["lucide-react"]
  },
  outputFileTracingRoot: path.join(__dirname)
};

module.exports = nextConfig;
