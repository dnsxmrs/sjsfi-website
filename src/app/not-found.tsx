import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Home } from "lucide-react";
import SiteChrome from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "We couldn't find that page. Head back to the Saint Joseph School of Fairview homepage.",
};

export default function NotFound() {
  return (
    <SiteChrome>
      <main id="main-content" className="flex flex-1 items-center justify-center bg-white px-6 py-16 sm:py-24">
        <section className="mx-auto w-full max-w-3xl text-center">
          <p className="text-6xl font-bold leading-none text-sjsfi-maroon sm:text-7xl">
            404
          </p>
          <h1 className="mt-6 text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl">
            We couldn&apos;t find that page.
          </h1>
          <p className="mx-auto mt-4 max-w-prose text-base leading-7 text-slate-700 sm:text-lg">
            The address may be outdated or incorrect. Use one of these links to continue exploring SJSFI.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-sjsfi-maroon px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#650000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sjsfi-maroon sm:w-auto"
            >
              <Home aria-hidden="true" size={18} />
              Go to homepage
            </Link>
            <Link
              href="/be-a-josephian"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-sjsfi-maroon/25 bg-white px-6 py-3 text-sm font-semibold text-sjsfi-maroon transition-colors hover:bg-sjsfi-maroon/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sjsfi-maroon sm:w-auto"
            >
              Admissions information
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
