import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import ProductFilters from "@/components/products/ProductFilters";
import { getProducts } from "@/lib/services/product.service";

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string;
    subCategory?: string;
    page?: string;
    limit?: string;
  }>;
}

function buildPageHref(
  pageNumber: number,
  category?: string,
  subCategory?: string
): string {
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (subCategory) query.set("subCategory", subCategory);
  query.set("page", String(pageNumber));
  return `/products?${query.toString()}`;
}

async function ProductsList({
  searchParams,
}: {
  searchParams: ProductsPageProps["searchParams"];
}) {
  await connection();
  const { category, subCategory, page, limit } = await searchParams;
  const { data: products, pagination } = await getProducts({
    category,
    subCategory,
    page,
    limit,
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm text-slate-600">
        <div>
          Showing{" "}
          <span className="font-semibold text-slate-900">
            {products.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-900">
            {pagination.totalProducts}
          </span>{" "}
          products
          {category && (
            <span>
              {" "}
              in <strong className="text-slate-900">{category}</strong>
            </span>
          )}
          {subCategory && (
            <span>
              {" "}
              / <strong className="text-slate-900">{subCategory}</strong>
            </span>
          )}
        </div>
        <div className="text-xs font-medium text-slate-500">
          Page {pagination.currentPage} of {pagination.totalPages} · ISR (60s)
        </div>
      </div>

      <ProductFilters initialProducts={products} />

      <div className="flex items-center justify-between border-t border-slate-200 pt-6">
        {pagination.hasPreviousPage ? (
          <Link
            href={buildPageHref(
              pagination.currentPage - 1,
              category,
              subCategory
            )}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            ← Previous
          </Link>
        ) : (
          <span className="rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-400">
            ← Previous
          </span>
        )}

        <span className="text-sm text-slate-600">
          Page <strong>{pagination.currentPage}</strong> of{" "}
          <strong>{pagination.totalPages}</strong>
        </span>

        {pagination.hasNextPage ? (
          <Link
            href={buildPageHref(
              pagination.currentPage + 1,
              category,
              subCategory
            )}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Next →
          </Link>
        ) : (
          <span className="rounded-lg border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-400">
            Next →
          </span>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
      <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
        Express API Catalog · ISR (60s)
      </span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        Products
      </h1>
      <p className="mt-2 mb-6 text-base leading-relaxed text-slate-600">
        Initial products are fetched on the server with 60-second ISR, paired
        with client-side search and filtering.
      </p>

      <Suspense
        fallback={
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
            Loading products...
          </div>
        }
      >
        <ProductsList searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
