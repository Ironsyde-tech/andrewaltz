import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/legal/terms")({
  head: () => ({
    meta: [
      { title: `Terms — ${SITE.brand}` },
      { name: "description", content: "Website terms of use for Andre Waltz Law Firm and Consultancy." },
      { property: "og:url", content: "/legal/terms" },
    ],
    links: [{ rel: "canonical", href: "/legal/terms" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <section className="bg-navy py-20 text-white">
        <div className="container-luxe">
          <SectionHeading eyebrow="Legal" title="Terms of Use" tone="light" />
        </div>
      </section>
      <section className="bg-background py-20">
        <article className="container-luxe max-w-3xl space-y-6 text-base leading-relaxed text-foreground/85">
          <p>By accessing this website you agree to the following terms. The information on this website is general in nature and does not constitute legal advice. No solicitor–client relationship is created by your use of this website or by submitting an inquiry through it.</p>
          <p>Trade marks, content and design elements on this site are the property of Andre Waltz — Law Firm and Consultancy unless otherwise noted, and may not be reproduced without permission.</p>
          <p>For questions, contact <a className="text-gold" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        </article>
      </section>
    </>
  );
}
