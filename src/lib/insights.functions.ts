import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type InsightSummary = {
  slug: string;
  title: string;
  excerpt: string;
  cover_url: string | null;
  author: string;
  tags: string[];
  published_at: string | null;
};

export type InsightFull = InsightSummary & { body_md: string };

export const listInsights = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("insights_posts")
    .select("slug,title,excerpt,cover_url,author,tags,published_at")
    .eq("published", true)
    .order("published_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as InsightSummary[];
});

const GetSchema = z.object({ slug: z.string().min(1).max(200) });

export const getInsight = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => GetSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("insights_posts")
      .select("slug,title,excerpt,cover_url,author,tags,published_at,body_md")
      .eq("slug", data.slug)
      .eq("published", true)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return (row ?? null) as InsightFull | null;
  });
