import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   /* config options here */
   experimental: {
      agentFeedback: true,
   },
   cacheComponents: true,
   partialPrefetching: true,
   turbopack: {
      rules: {
         "*.css": {
            loaders: ["@tailwindcss/turbopack"],
            as: "*.css",
         },
         "*.svg": {
            loaders: ["@svgr/webpack"],
            as: "*.js",
            condition: {
               query: "?react",
            },
         },
      },
   },
   images: {
      remotePatterns: [new URL(process.env.IMAGE_BUCKET + "/**")],
      qualities: [100, 75],
   },
   output: "standalone",
   outputFileTracingIncludes: {
      "**": ["./node_modules/sharp/**/*", "./node_modules/@img/**/*"],
   },
   async headers() {
      if (process.env.DISABLE_INDEXING !== "true") {
         return [];
      }

      return [
         {
            source: "/:path*",
            headers: [
               {
                  key: "X-Robots-Tag",
                  value: "noindex, nofollow, noarchive",
               },
            ],
         },
      ];
   },
};

export default nextConfig;
