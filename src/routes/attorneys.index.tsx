import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Linkedin, Mail, Search } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealStagger, RevealItem } from "@/components/Reveal";
import { ATTORNEYS, SITE } from "@/lib/site";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/attorneys/")({
  head: () => ({
    meta: [
      { title: `Attorneys — ${SITE.brand}` },
      {
        name: "description",
        content:
          "Meet the team. Andre Waltz, Principal Solicitor and ASIC-registered liquidator, leads the firm.",
      },
      { property: "og:title", content: `Attorneys — ${SITE.brand}` },
      { property: "og:description", content: "Meet the team at Andre Waltz Law Firm." },
      { property: "og:url", content: "/attorneys" },
    ],
    links: [{ rel: "canonical", href: "/attorneys" }],
  }),
  component: AttorneysIndex,
});

function Highlight({ text, query }: { text: string; query: string }) {
  if (!query.trim()) return <>{text}</>;
  const q = query.trim().toLowerCase();
  const parts: React.ReactNode[] = [];
  let remaining = text;
  let index = 0;
  let matchIndex = remaining.toLowerCase().indexOf(q);
  while (matchIndex !== -1) {
    if (matchIndex > 0) {
      parts.push(
        <span key={`${index}-pre`}>{remaining.slice(0, matchIndex)}</span>
      );
    }
    parts.push(
      <mark
        key={`${index}-mark`}
        className="bg-gold/30 px-0.5 text-gold-foreground"
      >
        {remaining.slice(matchIndex, matchIndex + q.length)}
      </mark>
    );
    remaining = remaining.slice(matchIndex + q.length);
    index++;
    matchIndex = remaining.toLowerCase().indexOf(q);
  }
  if (remaining) parts.push(<span key={`${index}-rest`}>{remaining}</span>);
  return <>{parts}</>;
}

function AttorneysIndex() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ATTORNEYS;
    return ATTORNEYS.filter((a) => {
      const nameMatch = a.name.toLowerCase().includes(q);
      const expertiseMatch = a.expertise.some((e) => e.toLowerCase().includes(q));
      return nameMatch || expertiseMatch;
    });
  }, [query]);

  return (
    <>
      <section className="bg-navy py-28 text-white">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Counsel"
            title="Senior counsel, personally engaged."
            intro="Every matter is led by the principal. We do not delegate strategy."
            tone="light"
          />
        </div>
      </section>
      <section className="bg-secondary py-24">
        <div className="container-luxe">
          <div className="mb-12 max-w-xl">
            <label htmlFor="attorney-search" className="sr-only">
              Search attorneys
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="attorney-search"
                type="search"
                placeholder="Search by name or expertise..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="h-12 rounded-none border border-border bg-background pl-11 pr-4 text-sm placeholder:text-muted-foreground/60 focus-visible:border-gold focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            {query && (
              <p className="mt-3 text-xs text-muted-foreground">
                {filtered.length} {filtered.length === 1 ? "result" : "results"} for "{query}"
              </p>
            )}
          </div>
          <RevealStagger className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.length === 0 ? (
              <div className="col-span-full py-16 text-center">
                <p className="text-sm text-muted-foreground">
                  No attorneys match "{query}". Try a different name or expertise keyword.
                </p>
              </div>
            ) : (
              filtered.map((a) => {
              const initials = a.name
                .replace(/,.*$/, "")
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((w) => w[0])
                .join("");
              return (
                <RevealItem key={a.slug} className="group">
                  <div className="relative flex h-full flex-col overflow-hidden border border-border bg-background p-8 transition duration-500 hover:border-gold/60 hover:shadow-[0_30px_80px_-40px_rgba(200,164,91,0.45)]">
                    <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent opacity-0 transition group-hover:opacity-100" />
                    <Link
                      to="/attorneys/$slug"
                      params={{ slug: a.slug }}
                      aria-label={`View profile — ${a.name}`}
                      className="absolute inset-0 z-0"
                    />
                    <div className="pointer-events-none relative z-10 flex flex-1 flex-col">
                      <div className="flex items-start justify-between">
                        <div
                          aria-hidden
                          className="grid h-16 w-16 place-items-center border border-gold/40 bg-navy font-display text-xl tracking-wide text-gold"
                        >
                          {initials}
                        </div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold/80">
                          {a.slug === "andre-waltz" ? "Principal" : "Counsel"}
                        </span>
                      </div>
                      <h3 className="mt-8 font-display text-2xl leading-tight">
                        <Highlight text={a.name} query={query} />
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">{a.role}</p>
                      <div className="my-6 h-px w-10 bg-gold/60" />
                      <ul className="space-y-2 text-xs text-muted-foreground">
                        {a.expertise.slice(0, 3).map((e) => (
                          <li key={e} className="flex items-start gap-2">
                            <span className="mt-1.5 inline-block h-1 w-1 flex-none rounded-full bg-gold" />
                            <span>
                              <Highlight text={e} query={query} />
                            </span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto flex items-center justify-between pt-8">
                        <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground transition group-hover:text-gold">
                          View profile <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                        <div className="pointer-events-auto relative z-10 flex gap-3">
                          <a aria-label={`LinkedIn — ${a.name}`} href={a.linkedin} className="text-muted-foreground hover:text-gold">
                            <Linkedin className="h-4 w-4" />
                          </a>
                          <a aria-label={`Email ${a.name}`} href={`mailto:${a.email}`} className="text-muted-foreground hover:text-gold">
                            <Mail className="h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </RevealItem>
              );
            }) )}
          </RevealStagger>
        </div>
      </section>
    </>
  );
}
