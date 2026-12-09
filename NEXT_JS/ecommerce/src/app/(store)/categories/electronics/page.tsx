import Link from "next/link";

export default function ElectronicsCategoryPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="mb-6 flex items-center gap-3 text-sm">
          <Link href="/" className="font-medium text-emerald-700 hover:underline">
            Home
          </Link>
          <span className="text-slate-400">/</span>
          <Link
            href="/categories"
            className="font-medium text-emerald-700 hover:underline"
          >
            Categories
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-600">Electronics</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Category Hierarchy — Level 2
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            Electronics
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            This is the <strong>Electronics</strong> category (
            <code>/categories/electronics</code>). In the category hierarchy, it
            sits directly beneath <strong>Categories</strong> (Level 1) and is
            the parent of <strong>Mobile</strong> (Level 3).
          </p>

          <div className="mt-8">
            <Link
              href="/categories/electronics/mobile"
              className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Go to Mobile Subcategory →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
