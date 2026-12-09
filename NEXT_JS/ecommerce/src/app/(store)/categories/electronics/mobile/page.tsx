import Link from "next/link";
import Navigation from "@/components/Navigation";

export default function MobileCategoryPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 border-b border-slate-200 pb-6">
          <Navigation />
        </div>
        <div className="mb-6 flex flex-wrap items-center gap-3 text-sm">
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
          <Link
            href="/categories/electronics"
            className="font-medium text-emerald-700 hover:underline"
          >
            Electronics
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-600">Mobile</span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Category Hierarchy — Level 3
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            Mobile
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            This is the <strong>Mobile</strong> subcategory (
            <code>/categories/electronics/mobile</code>). In the category
            hierarchy, it is nested under <strong>Categories</strong> →{" "}
            <strong>Electronics</strong> → <strong>Mobile</strong>.
          </p>

          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Hierarchy Path</p>
            <p className="mt-1">Categories (Level 1) → Electronics (Level 2) → Mobile (Level 3)</p>
          </div>
        </div>
      </div>
    </main>
  );
}
