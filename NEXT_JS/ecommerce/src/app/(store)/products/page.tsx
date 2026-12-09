import { Suspense } from "react";
import Link from "next/link";
import { products } from "@/lib/products";

interface ProductsPageProps {
  searchParams: Promise<{
    search?: string;
    page?: string;
    sort?: string;
  }>;
}

async function SearchParamsDisplay({
  searchParams,
}: {
  searchParams: ProductsPageProps["searchParams"];
}) {
  const { search, page, sort } = await searchParams;

  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-700">
        Received Search Parameters
      </h2>
      <dl className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
            search
          </dt>
          <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">
            {search || "Not provided"}
          </dd>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
            page
          </dt>
          <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">
            {page || "Not provided"}
          </dd>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-500">
            sort
          </dt>
          <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">
            {sort || "Not provided"}
          </dd>
        </div>
      </dl>
    </div>
  );
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Store Catalog &amp; Search Parameters
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            Products
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            This route (<code>/products</code>) reads URL query parameters via{" "}
            <code>searchParams</code> and displays their values without
            performing real filtering, sorting, or pagination.
          </p>

          <Suspense
            fallback={
              <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
                Loading search parameters...
              </div>
            }
          >
            <SearchParamsDisplay searchParams={searchParams} />
          </Suspense>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/products"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              No params
            </Link>
            <Link
              href="/products?search=iphone"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              ?search=iphone
            </Link>
            <Link
              href="/products?page=2"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              ?page=2
            </Link>
            <Link
              href="/products?sort=price"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              ?sort=price
            </Link>
            <Link
              href="/products?search=iphone&page=2&sort=price"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              ?search=iphone&amp;page=2&amp;sort=price
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-emerald-300 hover:bg-emerald-50/40"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    {product.brand} · {product.category}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-slate-900">
                    {product.name}
                  </h3>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                  <span className="text-sm font-semibold text-slate-900">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-slate-500">
                    /products/{product.id}
                  </span>
                </div>
              </Link>
            ))}
          </div>
      </div>
  );
}
