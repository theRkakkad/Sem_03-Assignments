import { Suspense } from "react";
import BackButton from "@/components/BackButton";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

async function ProductIdDisplay({
  params,
}: {
  params: ProductDetailPageProps["params"];
}) {
  const { id } = await params;

  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        Received Product ID
      </p>
      <p className="mt-2 font-mono text-2xl font-bold text-slate-900">{id}</p>
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          Dynamic Route — /products/[id]
        </span>
        <BackButton />
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Product Details
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        This dynamic route handles any product ID without creating separate
        page files.
      </p>

      <Suspense
        fallback={
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
            Loading product ID...
          </div>
        }
      >
        <ProductIdDisplay params={params} />
      </Suspense>
    </div>
  );
}
