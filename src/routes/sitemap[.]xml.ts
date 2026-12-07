import { createFileRoute } from "@tanstack/react-router";
import { projects, site } from "@/content";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () =>
        new Response(
          `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site.url}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>${projects
            .filter((p) => p.tier === "main")
            .map(
              (p) =>
                `<url><loc>${site.url}/projects/${p.slug}</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>`,
            )
            .join(
              "",
            )}<url><loc>${site.url}/kpis</loc><changefreq>monthly</changefreq><priority>0.6</priority></url></urlset>`,
          { headers: { "Content-Type": "application/xml; charset=utf-8" } },
        ),
    },
  },
});
