import { createFileRoute } from "@tanstack/react-router";

const BASE_URL = "";

const STATIC = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/about", priority: "0.8", changefreq: "monthly" },
  { path: "/practice-areas", priority: "0.9", changefreq: "monthly" },
  { path: "/attorneys", priority: "0.8", changefreq: "monthly" },
  { path: "/insights", priority: "0.7", changefreq: "weekly" },
  { path: "/faq", priority: "0.5", changefreq: "monthly" },
  { path: "/contact", priority: "0.7", changefreq: "monthly" },
  { path: "/legal/privacy", priority: "0.3", changefreq: "yearly" },
  { path: "/legal/terms", priority: "0.3", changefreq: "yearly" },
  { path: "/legal/disclaimer", priority: "0.3", changefreq: "yearly" },
] as const;

import { PRACTICE_AREAS, ATTORNEYS } from "@/lib/site";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data: posts } = await supabaseAdmin
          .from("insights_posts")
          .select("slug,published_at")
          .eq("published", true);

        const dynamic = [
          ...PRACTICE_AREAS.map((p) => ({ path: `/practice-areas/${p.slug}`, priority: "0.6", changefreq: "monthly" as const })),
          ...ATTORNEYS.map((a) => ({ path: `/attorneys/${a.slug}`, priority: "0.6", changefreq: "monthly" as const })),
          ...(posts ?? []).map((p) => ({ path: `/insights/${p.slug}`, priority: "0.6", changefreq: "monthly" as const })),
        ];

        const all = [...STATIC, ...dynamic];
        const urls = all.map((e) => `  <url>\n    <loc>${BASE_URL}${e.path}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`).join("\n");
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
