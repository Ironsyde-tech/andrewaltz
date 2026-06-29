import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/Reveal";
import { ATTORNEYS, SITE } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About — ${SITE.brand} Law Firm` },
      {
        name: "description",
        content:
          "A dedicated team of legal experts, registered liquidators, and financial consultants combining Australian expertise with international capabilities.",
      },
      { property: "og:title", content: `About — ${SITE.brand}` },
      {
        property: "og:description",
        content:
          "A dedicated team of legal experts and ASIC-registered liquidators delivering cross-border solutions.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const TIMELINE = [
  { year: "2010", title: "Practice founded", body: "Andre Waltz commences private practice in commercial and contract law." },
  { year: "2017", title: "Registered Liquidator", body: "ASIC registration secured; insolvency and restructuring practice opens." },
  { year: "2020", title: "Cross-border expansion", body: "Coordinated counsel relationships established across ASEAN, EU and US." },
  { year: "2023", title: "Austin office", body: "U.S. presence established at 600 Congress Ave, Austin, Texas." },
  { year: "2025", title: "Today", body: "Sydney and Austin offices serving boards, executives and private clients globally." },
];

function AboutPage() {
  const andre = ATTORNEYS[0];
  return (
    <>
      <section className="relative bg-navy py-28 text-white">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=2400&q=80"
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/85 to-navy" />
        </div>
        <div className="container-luxe relative">
          <SectionHeading
            eyebrow="About the firm"
            title="Locally grounded. Internationally fluent."
            intro="We are a dedicated team of legal experts, registered liquidators, and financial consultants with a dual focus: delivering locally grounded advice under Australian law while providing seamless cross-border solutions."
            tone="light"
          />
        </div>
      </section>

      <section className="bg-background py-28 text-foreground">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <img
              src="https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=1400&q=80"
              alt="Modern law firm interior"
              className="h-[520px] w-full object-cover"
            />
          </Reveal>
          <div className="lg:col-span-7">
            <div className="eyebrow"><span className="gold-rule mr-3" />Mission · Vision · Values</div>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              The discipline of a firm that takes <em className="text-gold">your matter</em> personally.
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {[
                { h: "Mission", b: "To deliver strategic legal advice, tailored solutions, and robust representation in domestic and cross-border matters." },
                { h: "Vision", b: "To be the trusted bridge between Australian law and international commerce — calm, surgical, decisive." },
                { h: "Values", b: "Plain-English advice. Transparent fees. Hands-on leadership. Unwavering confidentiality." },
              ].map((c) => (
                <div key={c.h} className="border-t border-gold/30 pt-5">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">{c.h}</div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.b}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-28">
        <div className="container-luxe">
          <SectionHeading eyebrow="Timeline" title="Fifteen years in the making." />
          <RevealStagger className="mt-16 grid gap-px bg-border md:grid-cols-5">
            {TIMELINE.map((t) => (
              <RevealItem key={t.year} className="bg-background p-8">
                <div className="font-display text-3xl text-gold">{t.year}</div>
                <div className="mt-3 text-sm font-semibold">{t.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>
      </section>

      <section className="bg-charcoal py-28 text-white">
        <div className="container-luxe grid gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="eyebrow"><span className="gold-rule mr-3" />Principal</div>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">{andre.name}</h2>
            <div className="mt-2 text-sm text-gold">{andre.role}</div>
            {andre.bio.map((p, i) => (
              <p key={i} className="mt-5 text-base leading-relaxed text-white/75">{p}</p>
            ))}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "15+ years in commercial / contract law",
                "8 years as an ASIC-registered liquidator",
                "Cross-border insolvency under UNCITRAL",
                "Safe harbour advisory for foreign-owned entities",
              ].map((b) => (
                <div key={b} className="flex items-start gap-3 text-sm text-white/80">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-gold" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <Link
              to="/attorneys/$slug"
              params={{ slug: andre.slug }}
              className="mt-10 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-gold"
            >
              Full profile <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal>
            <div className="relative border border-gold/40 bg-navy/60 p-10">
              <div className="absolute -inset-3 border border-gold/20" />
              <div className="relative flex h-[620px] flex-col">
                <div
                  aria-hidden
                  className="grid h-28 w-28 place-items-center border border-gold/60 bg-navy font-display text-4xl tracking-wide text-gold"
                >
                  AW
                </div>
                <div className="mt-8 h-px w-12 bg-gold" />
                <div className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                  Principal
                </div>
                <div className="mt-2 font-display text-2xl text-white">{andre.name}</div>
                <div className="mt-1 text-sm text-white/70">{andre.role}</div>
                <p className="mt-6 text-sm leading-relaxed text-white/70">{andre.bio[0]}</p>
                <div className="mt-auto grid grid-cols-2 gap-6 pt-8 text-xs text-white/70">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-white/45">Languages</div>
                    <div className="mt-1 text-white/85">{andre.languages.join(" · ")}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.22em] text-white/45">Jurisdictions</div>
                    <div className="mt-1 text-white/85">{andre.jurisdictions.slice(0, 3).join(" · ")}</div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
