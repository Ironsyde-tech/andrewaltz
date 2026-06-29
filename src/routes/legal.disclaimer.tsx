import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/legal/disclaimer")({
  head: () => ({
    meta: [
      { title: "Legal Disclaimer — Andre Waltz" },
      { name: "description", content: "Legal disclaimer for Andre Waltz Law Firm and Consultancy." },
      { property: "og:url", content: "/legal/disclaimer" },
    ],
    links: [{ rel: "canonical", href: "/legal/disclaimer" }],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <section className="bg-navy py-20 text-white">
        <div className="container-luxe">
          <SectionHeading eyebrow="Legal" title="Legal Disclaimer" tone="light" />
        </div>
      </section>
      <section className="bg-background py-20">
        <article className="container-luxe max-w-3xl space-y-6 text-base leading-relaxed text-foreground/85">
          <p>The information on this website is provided for general information only and does not constitute legal advice. You should not act or refrain from acting on the basis of content included on this website without obtaining legal advice specific to your circumstances.</p>
          <p>Liability limited by a scheme approved under Professional Standards Legislation, where applicable.</p>
        </article>
      </section>
    </>
  );
}
