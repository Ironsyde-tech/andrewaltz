import { Link } from "@tanstack/react-router";
import { Linkedin, Facebook, Twitter, MapPin, Mail } from "lucide-react";
import { useState } from "react";
import { NAV_LINKS, PRACTICE_AREAS, SITE } from "@/lib/site";
import { subscribeNewsletter } from "@/lib/marketing.functions";
import logoAsset from "@/assets/andre-waltz-logo.png.asset.json";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "ok" | "err">("idle");
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    try {
      await subscribeNewsletter({ data: { email } });
      setStatus("ok");
      setEmail("");
    } catch {
      setStatus("err");
    } finally {
      setPending(false);
    }
  }

  return (
    <footer className="bg-navy text-white/80">
      <div className="container-luxe py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">

            <img
              src={logoAsset.url}
              alt={`${SITE.brand} Law Firm`}
              className="h-14 w-auto"
              loading="lazy"
              decoding="async"
            />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              Strategic legal advice, tailored solutions, and robust representation in domestic
              and cross-border matters — including insolvency, debt recovery and commercial
              disputes.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a aria-label="LinkedIn" href="#" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-gold hover:text-gold">
                <Linkedin className="h-4 w-4" />
              </a>
              <a aria-label="Facebook" href="#" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-gold hover:text-gold">
                <Facebook className="h-4 w-4" />
              </a>
              <a aria-label="X (Twitter)" href="#" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-gold hover:text-gold">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterHeader>Navigate</FooterHeader>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-white/65 transition hover:text-gold">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <FooterHeader>Practice</FooterHeader>
            <ul className="mt-5 space-y-3 text-sm">
              {PRACTICE_AREAS.slice(0, 8).map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/practice-areas/$slug"
                    params={{ slug: p.slug }}
                    className="text-white/65 transition hover:text-gold"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <FooterHeader>Newsletter</FooterHeader>
            <p className="mt-5 text-sm text-white/65">
              Quarterly legal insights for boards, executives and counsel.
            </p>
            <form onSubmit={submit} className="mt-4 flex gap-0">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@firm.com"
                aria-label="Email address"
                className="w-full rounded-l-sm border border-white/15 bg-white/5 px-3 py-3 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
              />
              <button
                type="submit"
                disabled={pending}
                className="rounded-r-sm border border-l-0 border-gold bg-gold px-4 text-xs font-semibold uppercase tracking-[0.2em] text-navy transition hover:bg-gold/90 disabled:opacity-60"
              >
                {pending ? "…" : "Join"}
              </button>
            </form>
            {status === "ok" ? (
              <p className="mt-2 text-xs text-gold">Thank you — you'll hear from us soon.</p>
            ) : null}
            {status === "err" ? (
              <p className="mt-2 text-xs text-destructive">Something went wrong. Please try again.</p>
            ) : null}

            <div className="mt-8 space-y-3 text-sm text-white/65">
              <div className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <a href={`mailto:${SITE.email}`} className="min-w-0 break-all hover:text-gold">{SITE.email}</a>
              </div>

              {SITE.offices.map((o) => (
                <div key={o.city} className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 text-gold" />
                  <span>{o.address}, {o.region}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row md:items-center">
          <p>{SITE.copyright}</p>
          <div className="flex gap-6">
            <Link to="/legal/privacy" className="hover:text-gold">Privacy Policy</Link>
            <Link to="/legal/terms" className="hover:text-gold">Terms</Link>
            <Link to="/legal/disclaimer" className="hover:text-gold">Legal Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">{children}</div>
  );
}
