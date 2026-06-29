import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportClientError } from "../lib/error-reporting";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { FloatingCta } from "@/components/FloatingCta";
import { CookieConsent } from "@/components/CookieConsent";
import { SITE } from "@/lib/site";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy px-4 text-white">
      <div className="max-w-md text-center">
        <div className="eyebrow">Error 404</div>
        <h1 className="mt-4 font-display text-7xl text-white">Lost in chambers</h1>
        <p className="mt-4 text-sm text-white/65">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-sm border border-gold bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-navy"
        >
          Return home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportClientError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy px-4 text-white">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl">Something went wrong</h1>
        <p className="mt-3 text-sm text-white/65">
          Please try again, or return to the home page.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-sm border border-gold bg-gold px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-navy"
          >
            Try again
          </button>
          <a
            href="/"
            className="rounded-sm border border-white/20 px-5 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/80"
          >
            Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${SITE.brand} — Law Firm & Consultancy` },
      {
        name: "description",
        content:
          "International legal expertise — civil, commercial, criminal, corporate and cross-border matters. Offices in Sydney and Austin.",
      },
      { name: "author", content: SITE.brand },
      { name: "theme-color", content: "#08111F" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: SITE.brand },
      { property: "og:title", content: `${SITE.brand} — Law Firm & Consultancy` },
      {
        property: "og:description",
        content:
          "Strategic legal advice, tailored solutions, and robust representation in domestic and cross-border matters.",
      },
      { property: "og:image", content: "/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: `${SITE.brand} — Law Firm & Consultancy` },
      {
        name: "twitter:description",
        content:
          "Strategic legal advice and robust representation in domestic and cross-border matters.",
      },
      { name: "twitter:image", content: "/og-image.jpg" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LegalService",
          name: SITE.brandFull,
          email: SITE.email,
          areaServed: ["AU", "US", "GB", "EU", "ASEAN"],
          address: SITE.offices.map((o) => ({
            "@type": "PostalAddress",
            streetAddress: o.address,
            addressLocality: o.city,
            addressCountry: o.country,
          })),
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="bg-navy text-white antialiased">
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <ScrollProgress />
      <Navbar />
      <main id="main" className="min-h-screen pt-20">
        <Outlet />
      </main>
      <Footer />
      <FloatingCta />
      <CookieConsent />
    </QueryClientProvider>
  );
}
