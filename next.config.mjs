import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

/** @type {import('next').NextConfig} */

const nextConfig = {
  output: "export",

  trailingSlash: true,

  reactStrictMode: true,

  poweredByHeader: false,

  images: {
    unoptimized: true,
  },

  turbopack: {
    root: projectRoot,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
