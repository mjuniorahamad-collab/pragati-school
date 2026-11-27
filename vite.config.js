import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { publicOrigin, publicPaths } from "./src/data/site.js";

export default defineConfig(({ mode }) => {
  const publicRelease = mode === "production";
  return {
    plugins: [
      react(),
      {
        name: "school-release-metadata",
        transformIndexHtml(html) {
          return publicRelease
            ? html.replace(
                'content="noindex, nofollow"',
                'content="index, follow"',
              )
            : html;
        },
        generateBundle() {
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source: publicRelease
              ? `User-agent: *\nAllow: /\nSitemap: ${publicOrigin}/sitemap.xml\n`
              : "# Review build: intentionally not indexed.\nUser-agent: *\nDisallow: /\n",
          });
          if (publicRelease) {
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source:
                '<?xml version="1.0" encoding="UTF-8"?>\n' +
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
                publicPaths
                  .map(
                    (path) => `  <url><loc>${publicOrigin}${path}</loc></url>`,
                  )
                  .join("\n") +
                "\n</urlset>\n",
            });
          }
        },
      },
    ],
    server: {
      host: "0.0.0.0",
      port: 5173,
      strictPort: true,
      allowedHosts: true,
    },
    preview: { host: "0.0.0.0", port: 4173, allowedHosts: true },
    build: { target: "es2020", assetsInlineLimit: 0 },
  };
});
