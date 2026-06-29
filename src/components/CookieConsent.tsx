"use client";
import { useEffect, useState } from "react";

export function CookieConsent() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!localStorage.getItem("aw-cookie-ok")) {
      const t = setTimeout(() => setShow(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);
  if (!show) return null;
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 md:inset-x-auto md:bottom-6 md:left-6 md:max-w-md">
      <div className="rounded-sm border border-white/10 bg-navy/95 p-5 text-sm text-white/85 shadow-2xl backdrop-blur">
        <p className="leading-relaxed">
          We use essential cookies to make this site work. By continuing, you agree to our use of
          cookies as described in our Privacy Policy.
        </p>
        <div className="mt-3 flex gap-2">
          <button
            onClick={() => {
              localStorage.setItem("aw-cookie-ok", "1");
              setShow(false);
            }}
            className="rounded-sm bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-navy"
          >
            Accept
          </button>
          <button
            onClick={() => setShow(false)}
            className="rounded-sm border border-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/80"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
}
