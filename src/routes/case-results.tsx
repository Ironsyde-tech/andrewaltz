import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, ArrowRight, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/Reveal";
import { CASE_RESULTS, FIRM_METRICS, SITE } from "@/lib/site";

export const Route = createFileRoute("/case-results")({
  head: () => ({
    meta: [
      { title: `Case Results — ${SITE.brand}` },
      {
        name: "description",
        content:
          "Anonymised matter outcomes across cross-border insolvency, asset recovery, M&A, sovereign wealth and commercial litigation.",
      },
      { property: "og:title", content: `Case Results — ${SITE.brand}` },
      {
        property: "og:description",
        content:
          "A representative selection of anonymised outcomes from the firm's recent international practice.",
      },
      { property: "og:url", content: "/case-results" },
    ],
    links: [{ rel: "canonical", href: "/case-results" }],
  }),
  component: CaseResultsPage,
});

function CaseResultsPage() {
  const [q, setQ] = useState("");
  const practices = useMemo(() => {
    const set = new Set(CASE_RESULTS.map((c) => c.practice));
    return ["All", ...Array.from(set)];
  }, []);
  const [practice, setPractice] = useState<string>("All");

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return CASE_RESULTS.filter((c) => {
      const matchesPractice = practice === "All" || c.practice === practice;
      const matchesQ =
        !needle ||
        c.title.toLowerCase().includes(needle) ||
        c.issue.toLowerCase().includes(needle) ||
        c.outcome.toLowerCase().includes(needle) ||
        c.jurisdiction.toLowerCase().includes(needle) ||
        c.practice.toLowerCase().includes(needle);
      return matchesPractice && matchesQ;
    });
  }, [q, practice]);

  return (
    <>
      <section className="bg-navy py-24 text-white">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Case Results"
            title="A representative selection of outcomes."
            intro="The matters below are anonymised. Client identities, deal counterparties and confidential commercial terms are withheld. Past results do not guarantee future outcomes."
            tone="light"
          />
          <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-4">
            {FIRM_METRICS.map((m) => (
              <div key={m.label} className="bg-navy p-6">
                <div className="font-display text-3xl text-gold">{m.value}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.22em] text-white/60">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary py-24">
        <div className="container-luxe">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="relative w-full md:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search by issue, jurisdiction or outcome…"
                aria-label="Search case results"
                className="w-full rounded-sm border border-border bg-background px-4 py-3 pl-10 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em]">
              {practices.map((p) => (
                <button
                  key={p}
                  onClick={() => setPractice(p)}
                  className={
                    "rounded-sm border px-3 py-2 font-semibold transition " +
                    (practice === p
                      ? "border-gold bg-gold text-navy"
                      : "border-border text-muted-foreground hover:border-gold/50")
                  }
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 text-xs uppercase tracking-[0.22em] text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "matter" : "matters"} shown
          </div>

          <RevealStagger className="mt-8 grid gap-px bg-border md:grid-cols-2">
            {filtered.map((c, i) => (
              <RevealItem key={`${c.title}-${i}`}>
                <article className="flex h-full flex-col bg-background p-10">
                  <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">
                    <span>{c.practice}</span>
                    <span className="text-muted-foreground">{c.year}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl leading-snug">{c.title}</h3>
                  <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    {c.jurisdiction}
                  </div>
                  <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-foreground/80">Issue</div>
                      <p className="mt-1">{c.issue}</p>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-foreground/80">Outcome</div>
                      <p className="mt-1">{c.outcome}</p>
                    </div>
                  </div>
                  <div className="mt-8 inline-flex items-center gap-2 self-start rounded-sm border border-gold/40 bg-gold/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                    <ShieldCheck className="h-3.5 w-3.5" /> {c.highlight}
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealStagger>

          {filtered.length === 0 ? (
            <Reveal className="py-16 text-center text-sm text-muted-foreground">
              No matters match your filters.
            </Reveal>
          ) : null}
        </div>
      </section>

      <section className="bg-background py-24">
        <div className="container-luxe text-center">
          <p className="mx-auto max-w-2xl text-base text-muted-foreground">
            Discuss your matter in confidence with our team. Initial conversations are without obligation.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-navy transition hover:bg-gold/90"
          >
            Book Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
