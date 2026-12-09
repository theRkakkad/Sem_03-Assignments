import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { fetchProducts } from "@/lib/api";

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
  const { category, subCategory, page, limit } = await searchParams;
  const { data: products, pagination } = await fetchProducts({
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
          Page {pagination.currentPage} of {pagination.totalPages}
        </div>
      </div>

      {products.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-base font-semibold text-slate-900">
            No products matched these filters.
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your category or subcategory filter.
          </p>
          <div className="mt-4">
            <Link
              href="/products"
              className="inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              View All Products
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-emerald-300"
            >
              <div>
                <div className="relative mb-4 h-44 w-full overflow-hidden rounded-lg bg-slate-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                  {product.brand} · {product.category}
                </p>
                <h2 className="mt-1 line-clamp-2 text-base font-semibold text-slate-900">
                  {product.name}
                </h2>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                <span className="font-bold text-slate-900">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-xs text-slate-600">
                  ★ {product.rating} · Stock: {product.stock}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}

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
        Express API Catalog
      </span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        Products
      </h1>
      <p className="mt-2 mb-6 text-base leading-relaxed text-slate-600">
        Server-fetched products with category filtering and pagination from the
        Express backend.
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
