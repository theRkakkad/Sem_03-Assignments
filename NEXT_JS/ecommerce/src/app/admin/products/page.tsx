import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import DeleteProductButton from "@/components/admin/DeleteProductButton";
import { getProducts } from "@/lib/services/product.service";

interface AdminProductsPageProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

async function AdminProductsTable({
  searchParams,
}: {
  searchParams: AdminProductsPageProps["searchParams"];
}) {
  await connection();
  const { page } = await searchParams;
  const { data: products, pagination } = await getProducts({
    page,
    limit: "12",
  });

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Stock</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-3 font-mono text-xs text-slate-500">
                  {product.id}
                </td>
                <td className="px-4 py-3 font-medium text-slate-900">
                  <Link
                    href={`/products/${product.id}`}
                    className="hover:underline"
                  >
                    {product.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-slate-600">{product.category}</td>
                <td className="px-4 py-3 font-medium text-slate-900">
                  ${product.price.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-slate-600">{product.stock}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/products/${product.id}/edit`}
                      className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Edit
                    </Link>
                    <DeleteProductButton
                      productId={String(product.id)}
                      productName={product.name}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between pt-2">
        {pagination.hasPreviousPage ? (
          <Link
            href={`/admin/products?page=${pagination.currentPage - 1}`}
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
          <strong>{pagination.totalPages}</strong> ({pagination.totalProducts}{" "}
          products)
        </span>

        {pagination.hasNextPage ? (
          <Link
            href={`/admin/products?page=${pagination.currentPage + 1}`}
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

export default function AdminProductsPage({
  searchParams,
}: AdminProductsPageProps) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-14">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              Admin Management
            </span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Manage Products
            </h1>
          </div>

          <Link
            href="/admin/products/new"
            className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            + Add Product
          </Link>
        </div>

        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
              Loading admin product catalog...
            </div>
          }
        >
          <AdminProductsTable searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
