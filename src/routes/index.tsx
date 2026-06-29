import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Globe2,
  Award,
  Lock,
  Target,
  Briefcase,
  Building2,
  Scale,
  Gavel,
  Users,
  Heart,
  Layers,
  Banknote,
  Hammer,
  Search,
  ScrollText,
  ShieldCheck,
  GitMerge,
  Building,
  FileWarning,
  FileCheck2,
  Plane,
  Star,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, RevealItem, RevealStagger } from "@/components/Reveal";
import { StatCounter } from "@/components/StatCounter";
import {
  PRACTICE_AREAS,
  PROCESS_STEPS,
  SITE,
  TESTIMONIALS,
  TRUST_GROUPS,
  WHY_US,
} from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${SITE.brand} — Strategic Legal Excellence Across Borders` },
      {
        name: "description",
        content:
          "Andre Waltz — Law Firm and Consultancy. International expertise in civil, commercial, criminal, corporate and cross-border matters. Sydney · Austin.",
      },
      { property: "og:title", content: `${SITE.brand} — Strategic Legal Excellence Across Borders` },
      {
        property: "og:description",
        content:
          "International legal expertise delivering exceptional outcomes in complex civil, commercial, criminal, corporate, and cross-border matters.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const ICONS = {
  Briefcase, Building2, Scale, Gavel, Users, Heart, Layers, Globe2, Banknote,
  Hammer, Search, ScrollText, ShieldCheck, GitMerge, Building, FileWarning,
  FileCheck2, Plane, Award, Lock, Target,
} as const;

function Icon({ name, className }: { name: string; className?: string }) {
  const C = (ICONS as Record<string, React.ComponentType<{ className?: string }>>)[name] ?? Scale;
  return <C className={className} />;
}

function HomePage() {
  return (
    <>
      <Hero />
      <Trust />
      <AboutTeaser />
      <PracticesGrid />
      <WhyUs />
      <Process />
      <Testimonials />
      <FinalCta />
    </>
  );
}

function Hero() {
  return (
    <section className="relative -mt-20 h-[100svh] min-h-[680px] w-full overflow-hidden bg-navy text-white">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/85 to-charcoal/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,164,91,0.18),transparent_60%)]" />
      </div>

      <div className="container-luxe relative z-10 flex h-full flex-col justify-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <div className="eyebrow">
            <span className="gold-rule mr-3" />
            Andre Waltz · Law Firm &amp; Consultancy
          </div>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] text-white md:text-7xl lg:text-[5.5rem]">
            Strategic Legal <span className="italic text-gold">Excellence</span>
            <br className="hidden md:block" /> Across Borders.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
            {SITE.heroSub}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-navy transition hover:bg-gold/90"
            >
              Book a Consultation
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              to="/practice-areas"
              className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-7 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-white transition hover:border-gold hover:text-gold"
            >
              Explore Practice Areas
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-navy/40 backdrop-blur">
        <div className="container-luxe grid grid-cols-2 gap-8 py-10 md:grid-cols-4">
          {SITE.stats.map((s) => (
            <StatCounter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Trust() {
  return (
    <section className="bg-navy py-16 text-white">
      <div className="container-luxe">
        <div className="text-center text-[11px] font-semibold uppercase tracking-[0.32em] text-white/45">
          Trusted by international clients · corporate boards · financial institutions
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-4 md:grid-cols-3 lg:grid-cols-6">
          {TRUST_GROUPS.map((t) => (
            <div
              key={t}
              className="flex items-center justify-center border-l border-white/10 px-4 py-3 text-center text-xs font-medium uppercase tracking-[0.18em] text-white/60 first:border-l-0 md:border-l lg:first:border-l"
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutTeaser() {
  return (
    <section className="bg-background py-28 text-foreground">
      <div className="container-luxe grid gap-16 lg:grid-cols-2 lg:items-center">
        <Reveal className="relative">
          <div className="absolute -inset-4 rounded-sm border border-gold/30" aria-hidden />
          <img
            src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1600&q=80"
            alt="Counsel reviewing matters in chambers"
            className="relative h-[560px] w-full object-cover"
          />
          <div className="absolute bottom-6 left-6 right-6 z-10 bg-navy/95 p-6 text-white">
            <div className="text-[10px] font-semibold uppercase tracking-[0.32em] text-gold">
              Principal
            </div>
            <div className="mt-2 font-display text-2xl">Andre Waltz</div>
            <div className="text-sm text-white/70">Principal Solicitor &amp; Registered Liquidator</div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="About the Firm"
            title="A firm built for matters that cross borders."
            intro="At our Law and Consultancy Office, led by Principal Solicitor Andre Waltz, we provide strategic legal advice, tailored solutions, and robust representation in both domestic and cross-border matters — including insolvency, debt recovery, and commercial disputes."
          />
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            We act before Australian courts and regulatory bodies and offer guidance in
            cross-jurisdictional cases, with a commitment to protecting your interests and
            preserving your reputation in today's global business landscape.
          </p>
          <ul className="mt-8 space-y-3">
            {[
              "International transactions under Australian and foreign law",
              "Global insolvencies coordinated across courts",
              "Regulatory bridges across multiple jurisdictions",
            ].map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-gold" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/about"
            className="mt-10 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-foreground transition hover:text-gold"
          >
            Read our story
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function PracticesGrid() {
  const featured = PRACTICE_AREAS.slice(0, 8);
  return (
    <section className="bg-secondary py-28 text-foreground">
      <div className="container-luxe">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Practice Areas"
            title="A full-service practice for complex commercial life."
          />
          <Link
            to="/practice-areas"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-foreground hover:text-gold"
          >
            All practice areas
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <RevealStagger className="mt-14 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <RevealItem key={p.slug}>
              <Link
                to="/practice-areas/$slug"
                params={{ slug: p.slug }}
                className="group flex h-full flex-col bg-background p-8 transition hover:bg-navy hover:text-white"
              >
                <Icon name={p.icon} className="h-7 w-7 text-gold" />
                <h3 className="mt-6 font-display text-xl leading-snug">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition group-hover:text-white/70">
                  {p.short}
                </p>
                <span className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  Read more <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(200,164,91,0.12),transparent_55%)]" />
      <div className="container-luxe relative">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="The standards of an international firm. The attention of a boutique."
          tone="light"
          align="center"
        />
        <RevealStagger className="mt-16 grid gap-px bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {WHY_US.map((w) => (
            <RevealItem key={w.title} className="bg-navy p-8">
              <Icon name={w.icon} className="h-8 w-8 text-gold" />
              <h3 className="mt-6 font-display text-2xl text-white">{w.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{w.body}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="bg-background py-28 text-foreground">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Client Process"
          title="A disciplined path from consultation to resolution."
          align="center"
        />
        <RevealStagger className="relative mt-16 grid gap-12 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent md:block" />
          {PROCESS_STEPS.map((s, i) => (
            <RevealItem key={s.title} className="relative text-center md:text-left">
              <div className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/50 bg-background font-display text-xl text-gold md:mx-0">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-6 font-display text-xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];
  return (
    <section className="bg-charcoal py-28 text-white">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="In Their Words"
          title="Client testimonials"
          tone="light"
          align="center"
        />
        <Reveal className="mx-auto mt-16 max-w-4xl text-center">
          <div className="mb-6 flex justify-center gap-1.5">
            {Array.from({ length: 5 }).map((_, k) => (
              <Star key={k} className="h-4 w-4 fill-gold text-gold" />
            ))}
          </div>
          <blockquote className="font-display text-2xl leading-snug text-white md:text-3xl">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <div className="mt-8 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
            {t.name}
          </div>
          <div className="text-sm text-white/60">{t.org}</div>

          <div className="mt-10 flex justify-center gap-2">
            {TESTIMONIALS.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Show testimonial ${k + 1}`}
                className={
                  "h-1.5 rounded-full transition-all " +
                  (k === i ? "w-10 bg-gold" : "w-4 bg-white/20 hover:bg-white/40")
                }
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white">
      <div className="absolute inset-0 opacity-30">
        <img
          src="https://images.unsplash.com/photo-1444084316824-dc26d6657664?auto=format&fit=crop&w=2400&q=80"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-transparent" />
      </div>
      <div className="container-luxe relative grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Engage Counsel"
            title="A confidential conversation is the first step."
            intro="Our principal will personally review your matter. We respond within one business day."
            tone="light"
          />
        </div>
        <div className="lg:justify-self-end">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-8 py-5 text-xs font-semibold uppercase tracking-[0.24em] text-navy transition hover:bg-gold/90"
          >
            Request a Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
