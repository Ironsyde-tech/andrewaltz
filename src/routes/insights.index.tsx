import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { listInsights, type InsightSummary } from "@/lib/insights.functions";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/insights/")({
  head: () => ({
    meta: [
      { title: `Insights — ${SITE.brand}` },
      { name: "description", content: "Legal insights for boards, executives and counsel." },
      { property: "og:title", content: `Insights — ${SITE.brand}` },
      { property: "og:description", content: "Quarterly legal insights from Andre Waltz Law Firm." },
      { property: "og:url", content: "/insights" },
    ],
    links: [{ rel: "canonical", href: "/insights" }],
  }),
  component: InsightsIndex,
});

function fmt(d: string | null) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-AU", { year: "numeric", month: "long", day: "numeric" });
}

function InsightsIndex() {
  const fetcher = useServerFn(listInsights);
  const { data, isLoading } = useQuery({
    queryKey: ["insights"],
    queryFn: () => fetcher(),
  });
  const posts = (data ?? []) as InsightSummary[];

  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string>("All");

  const allTags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ["All", ...Array.from(set).sort()];
  }, [posts]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesTag = tag === "All" || p.tags.includes(tag);
      const matchesQ =
        !needle ||
        p.title.toLowerCase().includes(needle) ||
        p.excerpt.toLowerCase().includes(needle) ||
        p.author.toLowerCase().includes(needle) ||
        p.tags.some((t) => t.toLowerCase().includes(needle));
      return matchesTag && matchesQ;
    });
  }, [posts, q, tag]);

  const featured = filtered[0];
  const rest = filtered.slice(1);
  const isFiltering = q.trim().length > 0 || tag !== "All";

  return (
    <>
      <section className="bg-navy py-24 text-white">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Insights"
            title="Plain-English commentary on complex matters."
            intro="Legal insights for boards, executives and counsel — across insolvency, restructuring, cross-border litigation and corporate matters."
            tone="light"
          />
          <div className="mt-10 flex flex-col items-stretch gap-3 md:flex-row md:items-center">
            <div className="relative w-full md:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search insights…"
                aria-label="Search insights"
                className="w-full rounded-sm border border-white/15 bg-white/5 px-4 py-3 pl-10 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
              />
            </div>
            {allTags.length > 1 ? (
              <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em]">
                {allTags.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTag(t)}
                    className={
                      "rounded-sm border px-3 py-2 font-semibold transition " +
                      (tag === t
                        ? "border-gold bg-gold text-navy"
                        : "border-white/15 text-white/75 hover:border-gold/50")
                    }
                  >
                    {t}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="container-luxe">
          {isLoading ? <div className="text-muted-foreground">Loading…</div> : null}
          {!isLoading && posts.length === 0 ? (
            <div className="text-muted-foreground">No articles yet. Check back soon.</div>
          ) : null}
          {!isLoading && posts.length > 0 && filtered.length === 0 ? (
            <div className="text-muted-foreground">
              No articles match your search. <button onClick={() => { setQ(""); setTag("All"); }} className="text-gold underline">Clear filters</button>
            </div>
          ) : null}

          {isFiltering && filtered.length > 0 ? (
            <div className="mb-8 text-xs uppercase tracking-[0.22em] text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "result" : "results"}
            </div>
          ) : null}

          {featured ? (
            <Link
              to="/insights/$slug"
              params={{ slug: featured.slug }}
              className="group grid gap-10 bg-background lg:grid-cols-2"
            >
              <div className="overflow-hidden">
                <img src={featured.cover_url ?? ""} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-10">
                <div className="flex flex-wrap gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
                  <span>{isFiltering ? "Top match" : "Featured"}</span>
                  {featured.tags.slice(0, 2).map((t) => <span key={t}>· {t}</span>)}
                </div>
                <h2 className="mt-4 font-display text-3xl leading-snug md:text-4xl">{featured.title}</h2>
                <p className="mt-4 text-base text-muted-foreground">{featured.excerpt}</p>
                <div className="mt-6 flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-muted-foreground">
                  <span>{featured.author}</span>
                  <span className="h-1 w-1 rounded-full bg-gold" />
                  <span>{fmt(featured.published_at)}</span>
                </div>
                <span className="mt-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                  Read article <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ) : null}

          {rest.length > 0 ? (
            <div className="mt-px grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <Link
                  key={p.slug}
                  to="/insights/$slug"
                  params={{ slug: p.slug }}
                  className="group flex flex-col bg-background transition hover:bg-navy hover:text-white"
                >
                  <div className="overflow-hidden">
                    <img src={p.cover_url ?? ""} alt="" className="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
                      {p.tags[0] ?? "Insight"}
                    </div>
                    <h3 className="mt-3 font-display text-xl leading-snug">{p.title}</h3>
                    <p className="mt-3 flex-1 text-sm text-muted-foreground transition group-hover:text-white/70">{p.excerpt}</p>
                    <div className="mt-5 text-[11px] uppercase tracking-[0.22em] text-muted-foreground transition group-hover:text-white/60">
                      {fmt(p.published_at)}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
