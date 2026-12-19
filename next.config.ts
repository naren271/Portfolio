import type { NextConfig } from "next";

// The site is published to GitHub Pages as plain files (see .github/workflows/deploy.yml).
// BASE_PATH is the repository name, e.g. "/naren-portfolio", set by the workflow;
// it stays empty for a "username.github.io" repository and when running locally.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  devIndicators: false, // hides the Next.js badge while working locally
  output: "export", // build to the /out folder as static files
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath }, // for files in /public, which Next.js does not prefix by itself
  trailingSlash: true, // /work/voidborn/ → /work/voidborn/index.html, which GitHub Pages serves directly
  // GitHub Pages can't resize images, so they load straight from Naren's ArtStation
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
