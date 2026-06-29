import { Link } from "@tanstack/react-router";
import { Calendar } from "lucide-react";

export function FloatingCta() {
  return (
    <Link
      to="/contact"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-gold bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-navy shadow-[0_18px_40px_-12px_rgba(200,164,91,0.6)] transition hover:-translate-y-0.5 hover:bg-gold/90"
    >
      <Calendar className="h-4 w-4" />
      <span className="hidden sm:inline">Book Consultation</span>
      <span className="sm:hidden">Consult</span>
    </Link>
  );
}
