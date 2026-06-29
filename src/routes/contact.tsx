import { createFileRoute } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Mail, MapPin, Phone, Clock, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site";
import { submitConsultation } from "@/lib/marketing.functions";

const FormSchema = z.object({
  fullName: z.string().trim().min(1, "Required").max(120),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().max(50).optional(),
  jurisdiction: z.string().trim().max(120).optional(),
  matterType: z.string().trim().max(120).optional(),
  message: z.string().trim().min(10, "Tell us a little more").max(4000),
});

type FormValues = z.infer<typeof FormSchema>;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${SITE.brand}` },
      {
        name: "description",
        content: "Book a confidential consultation. Offices in Sydney and Austin. Response within one business day.",
      },
      { property: "og:title", content: `Contact — ${SITE.brand}` },
      { property: "og:description", content: "Request a confidential legal consultation." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const submit = useServerFn(submitConsultation);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const { register, handleSubmit, formState, reset } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
  });

  async function onSubmit(values: FormValues) {
    setErr(null);
    try {
      await submit({
        data: {
          ...values,
          phone: values.phone || "",
          jurisdiction: values.jurisdiction || "",
          matterType: values.matterType || "",
        },
      });
      setSent(true);
      reset();
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong");
    }
  }

  return (
    <>
      <section className="bg-navy py-24 text-white">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Contact"
            title="Engage counsel — confidentially."
            intro="Tell us a little about your matter. Our principal will personally review your request and respond within one business day."
            tone="light"
          />
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 bg-background p-8 md:p-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Full name" error={formState.errors.fullName?.message}>
                  <input {...register("fullName")} className="input" autoComplete="name" />
                </Field>
                <Field label="Email" error={formState.errors.email?.message}>
                  <input {...register("email")} type="email" className="input" autoComplete="email" />
                </Field>
                <Field label="Phone">
                  <input {...register("phone")} className="input" autoComplete="tel" />
                </Field>
                <Field label="Jurisdiction">
                  <input {...register("jurisdiction")} className="input" placeholder="e.g. Australia / US / EU" />
                </Field>
                <Field label="Matter type">
                  <input {...register("matterType")} className="input" placeholder="Commercial, insolvency, …" />
                </Field>
              </div>
              <Field label="How can we help?" error={formState.errors.message?.message}>
                <textarea {...register("message")} rows={6} className="input resize-none" placeholder="Tell us a little about the matter." />
              </Field>
              <p className="text-xs text-muted-foreground">
                Submitting this form does not create a solicitor–client relationship.
              </p>
              <button
                type="submit"
                disabled={formState.isSubmitting}
                className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-navy transition hover:bg-gold/90 disabled:opacity-60"
              >
                {formState.isSubmitting ? "Sending…" : "Request Consultation"}
              </button>
              {sent ? (
                <div className="flex items-center gap-2 text-sm text-foreground">
                  <CheckCircle2 className="h-5 w-5 text-gold" /> Thank you — we'll be in touch within one business day.
                </div>
              ) : null}
              {err ? <div className="text-sm text-destructive">{err}</div> : null}
            </form>
          </Reveal>

          <aside className="space-y-8 lg:col-span-5">
            <div className="bg-navy p-8 text-white">
              <div className="eyebrow"><span className="gold-rule mr-3" />Offices</div>
              <div className="mt-6 space-y-6">
                {SITE.offices.map((o) => (
                  <div key={o.city}>
                    <div className="font-display text-xl">{o.city}, {o.country}</div>
                    <div className="mt-1 flex items-start gap-2 text-sm text-white/70">
                      <MapPin className="mt-0.5 h-4 w-4 text-gold" />
                      <span>{o.address}<br />{o.region}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-background p-8">
              <div className="eyebrow"><span className="gold-rule mr-3" />Direct</div>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /><a className="hover:text-gold" href={`mailto:${SITE.email}`}>{SITE.email}</a></div>
                <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /><span className="text-muted-foreground">Available on request</span></div>
              </div>
              <div className="mt-8 eyebrow"><span className="gold-rule mr-3" />Hours</div>
              <ul className="mt-4 space-y-2 text-sm">
                {SITE.hours.map((h) => (
                  <li key={h.label} className="flex items-center justify-between border-b border-border pb-2">
                    <span className="flex items-center gap-2 text-muted-foreground"><Clock className="h-4 w-4 text-gold" />{h.label}</span>
                    <span>{h.value}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden border border-border bg-background">
              <iframe
                title="Sydney office map"
                src="https://www.google.com/maps?q=Deutsche+Bank+Place,+126+Phillip+Street,+Sydney&output=embed"
                className="block h-72 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </aside>
        </div>
      </section>

      <style>{`
        .input {
          width: 100%;
          background: var(--secondary);
          border: 1px solid var(--border);
          padding: 0.85rem 1rem;
          font-size: 0.9rem;
          color: var(--foreground);
        }
        .input:focus { outline: none; border-color: var(--gold); }
      `}</style>
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">{label}</span>
      <div className="mt-2">{children}</div>
      {error ? <span className="mt-1 block text-xs text-destructive">{error}</span> : null}
    </label>
  );
}
