import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/legal/privacy")({
  head: () => ({
    meta: [
      { title: `Privacy Policy — ${SITE.brand}` },
      { name: "description", content: "Privacy policy for Andre Waltz Law Firm and Consultancy." },
      { property: "og:url", content: "/legal/privacy" },
    ],
    links: [{ rel: "canonical", href: "/legal/privacy" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <section className="bg-navy py-20 text-white">
        <div className="container-luxe">
          <SectionHeading eyebrow="Legal" title="Privacy Policy" tone="light" />
        </div>
      </section>
      <section className="bg-background py-20">
        <article className="container-luxe max-w-3xl space-y-6 text-base leading-relaxed text-foreground/85">
          <p>This policy describes how Andre Waltz — Law Firm and Consultancy collects, uses and protects information collected through this website. It is maintained by the firm and may be updated from time to time.</p>
          <h2 className="mt-10 font-display text-2xl">Information we collect</h2>
          <p>We collect information you voluntarily provide through our consultation and newsletter forms, including name, email, phone, jurisdiction, matter type and message content. We also collect basic technical information through standard server logs and essential cookies.</p>
          <h2 className="mt-10 font-display text-2xl">How we use information</h2>
          <p>We use the information to respond to your inquiry, evaluate potential conflicts, and send periodic legal insights where you have opted in. We do not sell personal information.</p>
          <h2 className="mt-10 font-display text-2xl">Retention</h2>
          <p>Information related to inquiries is retained for the period required to evaluate, respond to and document the engagement, consistent with our professional obligations.</p>
          <h2 className="mt-10 font-display text-2xl">Contact</h2>
          <p>Questions about this policy should be directed to <a className="text-gold" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        </article>
      </section>
    </>
  );
}
