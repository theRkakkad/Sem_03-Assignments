import type { Product } from "@/types/product";

interface ProductExtraInfoProps {
  product: Product;
}

export default async function ProductExtraInfo({
  product,
}: ProductExtraInfoProps) {
  // Development-only delay to demonstrate independent Suspense streaming fallback
  if (process.env.NODE_ENV === "development") {
    await new Promise((resolve) => setTimeout(resolve, 400));
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
        Additional Product Specifications
      </h2>
      <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-3.5">
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Subcategory
          </dt>
          <dd className="mt-1 font-medium text-slate-900">
            {product.subcategory || "General"}
          </dd>
        </div>
        <div className="rounded-lg bg-slate-50 p-3.5">
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Customer Reviews
          </dt>
          <dd className="mt-1 font-medium text-slate-900">
            {product.reviewCount ?? 0} reviews (Avg {product.rating} / 5)
          </dd>
        </div>
        <div className="rounded-lg bg-slate-50 p-3.5">
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Catalog Slug
          </dt>
          <dd className="mt-1 font-mono text-xs font-medium text-slate-800">
            {product.slug || `product-${product.id}`}
          </dd>
        </div>
        <div className="rounded-lg bg-slate-50 p-3.5">
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Availability Status
          </dt>
          <dd className="mt-1 font-medium text-slate-900">
            {product.isActive !== false ? "Active Listing" : "Inactive"}
            {product.isFeatured ? " · Featured" : ""}
          </dd>
        </div>
      </dl>
    </section>
  );
}
