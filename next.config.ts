import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  // Old modality URLs from the first site template, now served by the data type pages.
  async redirects() {
    return [
      ["/egocentric-video-data-collection", "/data-types/egocentric-video"],
      ["/indian-language-speech-data", "/data-types/indian-language-speech"],
      ["/screen-recording-data", "/data-types"],
      ["/image-data-collection", "/data-types/image-data"],
      ["/robotics-demonstration-data", "/data-types/robot-demonstration-data"],
      ["/custom-data-collection", "/request-data"],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  partialPrefetching: true,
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
