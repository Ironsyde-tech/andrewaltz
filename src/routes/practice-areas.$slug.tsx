import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import * as Icons from "lucide-react";
import { PRACTICE_AREAS, SITE } from "@/lib/site";

export const Route = createFileRoute("/practice-areas/$slug")({
  loader: ({ params }) => {
    const p = PRACTICE_AREAS.find((x) => x.slug === params.slug);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => {
    const p = loaderData!;
    return {
      meta: [
        { title: `${p.title} — ${SITE.brand}` },
        { name: "description", content: p.short },
        { property: "og:title", content: `${p.title} — ${SITE.brand}` },
        { property: "og:description", content: p.short },
        { property: "og:url", content: `/practice-areas/${p.slug}` },
      ],
      links: [{ rel: "canonical", href: `/practice-areas/${p.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="container-luxe py-32 text-center">
      <h1 className="font-display text-4xl">Practice area not found</h1>
      <Link to="/practice-areas" className="mt-6 inline-block text-gold">All practice areas →</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container-luxe py-32 text-center">
      <h1 className="font-display text-3xl">Something went wrong</h1>
      <p className="mt-4 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: Detail,
});

function Detail() {
  const p = Route.useLoaderData();
  const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[p.icon] ?? Icons.Scale;
  const related = PRACTICE_AREAS.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, 3);
  return (
    <>
      <section className="relative bg-navy py-28 text-white">
        <div className="absolute inset-0 opacity-25">
          <img src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2400&q=80" alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 to-navy" />
        </div>
        <div className="container-luxe relative">
          <Link to="/practice-areas" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            <ArrowLeft className="h-4 w-4" /> All Practice Areas
          </Link>
          <div className="mt-8 flex items-center gap-4">
            <span className="grid h-14 w-14 place-items-center rounded-sm border border-gold/40 text-gold"><Icon className="h-7 w-7" /></span>
            <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">{p.category}</div>
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] md:text-6xl">{p.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/75">{p.short}</p>
        </div>
      </section>

      <section className="bg-background py-24 text-foreground">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <article className="lg:col-span-8">
            {p.body.map((para: string, i: number) => (
              <p key={i} className="mt-6 text-lg leading-relaxed text-foreground/85 first:mt-0">{para}</p>
            ))}
            <h2 className="mt-12 font-display text-3xl">How we engage</h2>
            <ul className="mt-6 space-y-3">
              {["Confidential initial consultation","Written strategy memo with options, costs and timing","Disciplined execution and reporting","Resolution and post-matter review"].map((s) => (
                <li key={s} className="flex items-start gap-3 text-base"><CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-gold" /><span>{s}</span></li>
              ))}
            </ul>
            <Link to="/contact" className="mt-12 inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-navy">
              Discuss this matter <ArrowRight className="h-4 w-4" />
            </Link>
          </article>

          <aside className="lg:col-span-4">
            <div className="rounded-sm border border-border bg-secondary p-8">
              <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">Related practice</div>
              <ul className="mt-4 space-y-3 text-sm">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link to="/practice-areas/$slug" params={{ slug: r.slug }} className="flex items-center justify-between border-b border-border py-3 hover:text-gold">
                      <span>{r.title}</span><ArrowRight className="h-4 w-4 text-gold" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
