import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="mb-6">
          <Link
            href="/"
            className="text-sm font-medium text-emerald-700 hover:underline"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
          <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            Support &amp; Policies
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Welcome to our store terms page (<code>/terms</code>). This static
            route is organized inside the <code>(support)</code> route group so
            the group name does not appear in the URL.
          </p>

          <div className="mt-8 space-y-6 border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-600">
            <section>
              <h2 className="text-base font-semibold text-slate-900">
                1. Storefront Usage
              </h2>
              <p className="mt-1">
                This application demonstrates Next.js App Router static routing
                for an e-commerce storefront foundation.
              </p>
            </section>
            <section>
              <h2 className="text-base font-semibold text-slate-900">
                2. Orders &amp; Availability
              </h2>
              <p className="mt-1">
                Product listings and categories shown here are static placeholders
                for routing and navigation practice.
              </p>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
