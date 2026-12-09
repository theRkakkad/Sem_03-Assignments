import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductForm from "@/components/admin/ProductForm";
import { getProductById } from "@/lib/services/product.service";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

async function EditProductFormLoader({
  params,
}: {
  params: EditProductPageProps["params"];
}) {
  await connection();
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <ProductForm
      mode="edit"
      productId={String(product.id)}
      initialValues={{
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        stock: product.stock,
        image: product.image,
      }}
    />
  );
}

export default function EditProductPage({ params }: EditProductPageProps) {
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
          Admin · Edit Product
        </span>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Edit Product
        </h1>
        <p className="mt-2 mb-8 text-sm text-slate-600">
          Update product details with shared Zod validation and server-side
          authorization.
        </p>

        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
              Loading product details...
            </div>
          }
        >
          <EditProductFormLoader params={params} />
        </Suspense>
      </div>
    </div>
  );
}
