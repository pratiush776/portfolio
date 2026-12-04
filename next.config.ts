import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    // Force Turbopack root to this app directory.
    root: process.cwd(),
  },
  experimental: {
    viewTransition: true,
  },
  images: {
    // 75 is next/image's default and what every image on the site uses; 90 is the projects grid's
    // tiles, whose stills are interfaces shown small (see WorkTiles). Next 16 serves only the
    // qualities listed here, so a value missing from this list silently becomes the nearest one.
    qualities: [75, 90],
  },
  // Hide the dev-only "N" indicator badge (it never shipped to prod, but it clutters the landing
  // while developing / screenshotting).
  devIndicators: false,
};

export default nextConfig;
