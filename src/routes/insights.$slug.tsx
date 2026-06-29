import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft } from "lucide-react";
import { getInsight, type InsightFull } from "@/lib/insights.functions";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/insights/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `Insight — ${SITE.brand}` },
      { property: "og:url", content: `/insights/${params.slug}` },
    ],
    links: [{ rel: "canonical", href: `/insights/${params.slug}` }],
  }),
  errorComponent: ({ error }) => (
    <div className="container-luxe py-32 text-center text-sm text-muted-foreground">{error.message}</div>
  ),
  notFoundComponent: () => (
    <div className="container-luxe py-32 text-center">
      <h1 className="font-display text-3xl">Article not found</h1>
      <Link to="/insights" className="mt-4 inline-block text-gold">All insights →</Link>
    </div>
  ),
  component: Article,
});

function renderMd(md: string) {
  // Tiny markdown renderer: headings (##) and paragraphs and lists (-).
  const blocks = md.split(/\n\n+/);
  return blocks.map((b, i) => {
    if (b.startsWith("## ")) return <h2 key={i} className="mt-12 font-display text-3xl">{b.slice(3)}</h2>;
    if (b.startsWith("# ")) return <h1 key={i} className="mt-12 font-display text-4xl">{b.slice(2)}</h1>;
    if (b.startsWith("- ")) {
      const items = b.split("\n").map((l) => l.replace(/^- /, ""));
      return (
        <ul key={i} className="mt-6 list-disc space-y-2 pl-6 text-base text-foreground/85">
          {items.map((it, j) => <li key={j}>{it}</li>)}
        </ul>
      );
    }
    return <p key={i} className="mt-6 text-base leading-relaxed text-foreground/85">{b}</p>;
  });
}

function Article() {
  const { slug } = Route.useParams();
  const fetcher = useServerFn(getInsight);
  const { data, isLoading } = useQuery({
    queryKey: ["insight", slug],
    queryFn: () => fetcher({ data: { slug } }),
  });
  const post = data as InsightFull | null | undefined;

  if (isLoading) return <div className="container-luxe py-24 text-muted-foreground">Loading…</div>;
  if (!post) {
    return (
      <div className="container-luxe py-32 text-center">
        <h1 className="font-display text-3xl">Article not found</h1>
        <Link to="/insights" className="mt-4 inline-block text-gold">All insights →</Link>
      </div>
    );
  }

  return (
    <>
      <section className="bg-navy py-24 text-white">
        <div className="container-luxe">
          <Link to="/insights" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            <ArrowLeft className="h-4 w-4" /> All Insights
          </Link>
          <div className="mt-6 flex flex-wrap gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
            {post.tags.map((t) => <span key={t}>· {t}</span>)}
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-tight md:text-6xl">{post.title}</h1>
          <div className="mt-6 flex items-center gap-4 text-xs uppercase tracking-[0.22em] text-white/65">
            <span>{post.author}</span>
            <span className="h-1 w-1 rounded-full bg-gold" />
            <span>{post.published_at ? new Date(post.published_at).toLocaleDateString("en-AU", { year: "numeric", month: "long", day: "numeric" }) : ""}</span>
          </div>
        </div>
      </section>

      {post.cover_url ? (
        <div className="bg-secondary">
          <div className="container-luxe">
            <img src={post.cover_url} alt="" className="-mt-12 aspect-[21/9] w-full object-cover shadow-2xl" />
          </div>
        </div>
      ) : null}

      <section className="bg-secondary py-24">
        <article className="container-luxe max-w-3xl text-foreground">
          <p className="text-xl leading-relaxed text-foreground/85">{post.excerpt}</p>
          {renderMd(post.body_md)}
        </article>
      </section>
    </>
  );
}
