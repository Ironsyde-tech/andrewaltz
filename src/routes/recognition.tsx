import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, BadgeCheck, Users2, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealItem, RevealStagger } from "@/components/Reveal";
import {
  ADMISSIONS_REGISTRATIONS,
  MEMBERSHIPS,
  RECOGNITIONS,
  SITE,
  type Recognition,
} from "@/lib/site";

export const Route = createFileRoute("/recognition")({
  head: () => ({
    meta: [
      { title: `Recognition & Memberships — ${SITE.brand}` },
      {
        name: "description",
        content:
          "Admissions, registrations, professional memberships and industry recognition for Andre Waltz Law Firm and its attorneys.",
      },
      { property: "og:title", content: `Recognition & Memberships — ${SITE.brand}` },
      {
        property: "og:description",
        content:
          "Bar admissions, ASIC registrations, professional memberships and industry recognition.",
      },
      { property: "og:url", content: "/recognition" },
    ],
    links: [{ rel: "canonical", href: "/recognition" }],
  }),
  component: RecognitionPage,
});

function RecognitionPage() {
  return (
    <>
      <section className="bg-navy py-24 text-white">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Recognition & Memberships"
            title="Credentials, registrations and professional standing."
            intro="The firm's admissions, registrations and memberships speak to the standards we apply across every engagement."
            tone="light"
          />
        </div>
      </section>

      <Block
        eyebrow="Admissions & Registrations"
        icon={<BadgeCheck className="h-6 w-6 text-gold" />}
        items={ADMISSIONS_REGISTRATIONS}
      />

      <Block
        eyebrow="Professional Memberships"
        icon={<Users2 className="h-6 w-6 text-gold" />}
        items={MEMBERSHIPS}
        tone="alt"
      />

      <Block
        eyebrow="Industry Recognition"
        icon={<Award className="h-6 w-6 text-gold" />}
        items={RECOGNITIONS}
      />

      <section className="bg-navy py-20 text-white">
        <div className="container-luxe flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
              Verification
            </div>
            <p className="mt-3 max-w-2xl text-base text-white/75">
              Practitioner registrations may be independently verified through the relevant
              Australian regulator or bar association. Please contact the firm to confirm
              specific credentials for your matter.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-navy transition hover:bg-gold/90"
          >
            Contact the Firm <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

function Block({
  eyebrow,
  icon,
  items,
  tone = "default",
}: {
  eyebrow: string;
  icon: React.ReactNode;
  items: Recognition[];
  tone?: "default" | "alt";
}) {
  return (
    <section className={tone === "alt" ? "bg-secondary py-24" : "bg-background py-24"}>
      <div className="container-luxe">
        <div className="flex items-center gap-3">
          {icon}
          <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">
            {eyebrow}
          </div>
        </div>
        <RevealStagger className="mt-10 grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
          {items.map((r, i) => (
            <RevealItem key={`${r.title}-${i}`}>
              <article className="flex h-full flex-col bg-background p-8">
                {r.year ? (
                  <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
                    {r.year}
                  </div>
                ) : null}
                <h3 className="mt-2 font-display text-lg leading-snug">{r.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </article>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
