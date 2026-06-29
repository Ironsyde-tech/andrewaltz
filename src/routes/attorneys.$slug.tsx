import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Linkedin, Mail, MapPin, Languages, GraduationCap, ScrollText, BadgeCheck } from "lucide-react";
import { ATTORNEYS, SITE } from "@/lib/site";

export const Route = createFileRoute("/attorneys/$slug")({
  loader: ({ params }) => {
    const a = ATTORNEYS.find((x) => x.slug === params.slug);
    if (!a) throw notFound();
    return a;
  },
  head: ({ loaderData }) => {
    const a = loaderData!;
    return {
      meta: [
        { title: `${a.name} — ${a.role} — ${SITE.brand}` },
        { name: "description", content: a.bio[0] },
        { property: "og:title", content: `${a.name} — ${SITE.brand}` },
        { property: "og:description", content: a.bio[0] },
        { property: "og:url", content: `/attorneys/${a.slug}` },
      ],
      links: [{ rel: "canonical", href: `/attorneys/${a.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: a.name,
            jobTitle: a.role,
            email: a.email,
            worksFor: { "@type": "LegalService", name: SITE.brandFull },
            knowsLanguage: a.languages,
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-luxe py-32 text-center">
      <h1 className="font-display text-3xl">Profile not found</h1>
      <Link to="/attorneys" className="mt-4 inline-block text-gold">All attorneys →</Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container-luxe py-32 text-center text-sm text-muted-foreground">{error.message}</div>
  ),
  component: Profile,
});

function Profile() {
  const a = Route.useLoaderData();
  return (
    <>
      <section className="relative bg-charcoal py-28 text-white">
        <div className="container-luxe grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="relative border border-gold/40 bg-navy/60 p-10">
              <div className="absolute -inset-3 border border-gold/20" />
              <div className="relative">
                <div
                  aria-hidden
                  className="grid h-32 w-32 place-items-center border border-gold/60 bg-navy font-display text-4xl tracking-wide text-gold"
                >
                  {a.name
                    .replace(/,.*$/, "")
                    .split(/\s+/)
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((w: string) => w[0])
                    .join("")}
                </div>
                <div className="mt-10 h-px w-12 bg-gold" />
                <div className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
                  {a.slug === "andre-waltz" ? "Principal" : "Counsel"}
                </div>
                <div className="mt-2 font-display text-xl text-white">{a.name}</div>
                <div className="mt-1 text-sm text-white/70">{a.role}</div>
                <dl className="mt-8 space-y-3 text-xs text-white/70">
                  <div className="flex items-start gap-3">
                    <Languages className="mt-0.5 h-4 w-4 text-gold" />
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.22em] text-white/50">Languages</dt>
                      <dd className="mt-1 text-white/80">{a.languages.join(" · ")}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 text-gold" />
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.22em] text-white/50">Jurisdictions</dt>
                      <dd className="mt-1 text-white/80">{a.jurisdictions.join(" · ")}</dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Link to="/attorneys" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              <ArrowLeft className="h-4 w-4" /> All Attorneys
            </Link>
            <div className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              {a.slug === "andre-waltz" ? "Principal" : "Counsel"}
            </div>
            <h1 className="mt-2 font-display text-5xl md:text-6xl">{a.name}</h1>
            <div className="mt-3 text-base text-white/75">{a.role}</div>
            {a.bio.map((p: string, i: number) => (
              <p key={i} className="mt-5 text-base leading-relaxed text-white/75">{p}</p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${a.email}`} className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-navy">
                <Mail className="h-4 w-4" /> Email
              </a>
              <a href={a.linkedin} className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white">
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-sm border border-white/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-white hover:border-gold hover:text-gold">
                Book consultation <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-24 text-foreground">
        <div className="container-luxe grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
          <Block icon={BadgeCheck} title="Admissions" items={a.admissions} />
          <Block icon={GraduationCap} title="Education" items={a.education} />
          <Block icon={ScrollText} title="Expertise" items={a.expertise} />
          <Block icon={Languages} title="Languages" items={a.languages} />
          <Block icon={MapPin} title="Jurisdictions" items={a.jurisdictions} />
          <Block icon={ScrollText} title="Notable engagements" items={a.notable} />
        </div>
      </section>
    </>
  );
}

function Block({ icon: Icon, title, items }: { icon: React.ComponentType<{ className?: string }>; title: string; items: string[] }) {
  return (
    <div className="bg-background p-8">
      <div className="flex items-center gap-3">
        <Icon className="h-5 w-5 text-gold" />
        <h3 className="font-display text-xl">{title}</h3>
      </div>
      <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
        {items.map((s) => (
          <li key={s} className="flex items-start gap-2"><span className="mt-2 inline-block h-1 w-1 flex-none rounded-full bg-gold" />{s}</li>
        ))}
      </ul>
    </div>
  );
}
