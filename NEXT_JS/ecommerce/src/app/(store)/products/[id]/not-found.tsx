import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs sm:p-10">
      <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
        404 — Product Not Found
      </span>
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
        Product Not Found
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
        The requested product does not exist or may have been removed from the
        catalog.
      </p>
      <div className="mt-6">
        <Link
          href="/products"
          className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Back to Products
        </Link>
      </div>
    </div>
  );
}
