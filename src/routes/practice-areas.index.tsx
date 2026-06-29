import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/Reveal";
import { PRACTICE_AREAS, SITE } from "@/lib/site";
import { useState } from "react";
import * as Icons from "lucide-react";

export const Route = createFileRoute("/practice-areas/")({
  head: () => ({
    meta: [
      { title: `Practice Areas — ${SITE.brand}` },
      {
        name: "description",
        content:
          "Commercial, corporate, criminal, civil, family, insolvency and cross-border practice areas — under Australian law and across jurisdictions.",
      },
      { property: "og:title", content: `Practice Areas — ${SITE.brand}` },
      {
        property: "og:description",
        content:
          "A full-service practice covering Australian law and cross-border matters in eighteen practice areas.",
      },
      { property: "og:url", content: "/practice-areas" },
    ],
    links: [{ rel: "canonical", href: "/practice-areas" }],
  }),
  component: PracticeIndex,
});

function PracticeIndex() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<"All" | "Law Firm" | "Consultancy Office">("All");

  const filtered = PRACTICE_AREAS.filter((p) => {
    const matchesQ =
      !q ||
      p.title.toLowerCase().includes(q.toLowerCase()) ||
      p.short.toLowerCase().includes(q.toLowerCase());
    const matchesCat = cat === "All" || p.category === cat;
    return matchesQ && matchesCat;
  });

  return (
    <>
      <section className="bg-navy py-24 text-white">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Practice Areas"
            title="Eighteen practice areas. One coordinated firm."
            intro="Our services extend to both Australian and international clients, including matters with cross-border implications."
            tone="light"
          />
          <div className="mt-10 flex flex-col items-stretch gap-3 md:flex-row md:items-center">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search practice areas…"
              aria-label="Search practice areas"
              className="w-full rounded-sm border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none md:max-w-md"
            />
            <div className="flex gap-2 text-xs uppercase tracking-[0.2em]">
              {(["All", "Law Firm", "Consultancy Office"] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={
                    "rounded-sm border px-4 py-3 font-semibold transition " +
                    (cat === c
                      ? "border-gold bg-gold text-navy"
                      : "border-white/15 text-white/75 hover:border-gold/50")
                  }
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="container-luxe">
          <RevealStagger className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => {
              const Icon = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[p.icon] ?? Icons.Scale;
              return (
                <RevealItem key={p.slug}>
                  <Link
                    to="/practice-areas/$slug"
                    params={{ slug: p.slug }}
                    className="group flex h-full flex-col bg-background p-10 transition hover:bg-navy hover:text-white"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
                      {p.category}
                    </div>
                    <Icon className="mt-6 h-8 w-8 text-gold" />
                    <h3 className="mt-6 font-display text-2xl leading-snug">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition group-hover:text-white/70">
                      {p.short}
                    </p>
                    <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                      Learn more <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                    </span>
                  </Link>
                </RevealItem>
              );
            })}
          </RevealStagger>
          {filtered.length === 0 ? (
            <Reveal className="py-16 text-center text-sm text-muted-foreground">
              No practice areas match your search.
            </Reveal>
          ) : null}
        </div>
      </section>
    </>
  );
}
