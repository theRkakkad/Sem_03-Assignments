import Link from "next/link";

export default function CategoriesPage() {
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
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Category Hierarchy — Level 1 (Root)
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            Categories
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            You are on the top-level <strong>Categories</strong> page (
            <code>/categories</code>). Browse nested category levels below to
            see how App Router folder nesting maps to URLs.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Link
              href="/categories/electronics"
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Level 2
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                Electronics
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Explore <code>/categories/electronics</code>
              </p>
            </Link>

            <Link
              href="/categories/electronics/mobile"
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Level 3
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                Mobile
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Explore <code>/categories/electronics/mobile</code>
              </p>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
