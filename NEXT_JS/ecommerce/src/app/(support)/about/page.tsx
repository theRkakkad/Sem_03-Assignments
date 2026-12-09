import Link from "next/link";

export default function AboutPage() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          Static Rendering — /about
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          About {storeName}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          {storeName} is a modern e-commerce storefront built with the Next.js
          App Router. This page is statically rendered at build time without
          request-specific APIs or external data fetches.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-base font-semibold text-slate-900">
              Our Mission
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Delivering thoughtfully curated everyday essentials with clean
              design and dependable quality.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-base font-semibold text-slate-900">
              Rendering Mode
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Static Site Rendering — pre-rendered once at build time for fast,
              cacheable delivery.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Browse Products
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
