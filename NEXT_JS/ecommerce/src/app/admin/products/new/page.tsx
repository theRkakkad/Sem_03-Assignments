import Link from "next/link";
import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10 sm:px-8 sm:py-14">
      <div className="mb-6">
        <Link
          href="/admin/products"
          className="text-sm font-medium text-emerald-700 hover:underline"
        >
          ← Back to Admin Products
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          Admin · Create Product
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Add New Product
        </h1>
        <p className="mt-2 mb-8 text-sm text-slate-600">
          Validated on both the client (React Hook Form + Zod) and the server
          (Server Action).
        </p>

        <ProductForm mode="create" />
      </div>
    </div>
  );
}
