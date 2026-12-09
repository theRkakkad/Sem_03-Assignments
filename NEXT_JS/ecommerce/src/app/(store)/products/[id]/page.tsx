import { Suspense } from "react";
import BackButton from "@/components/BackButton";
import Navigation from "@/components/Navigation";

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
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-6">
          <Navigation />
          <BackButton />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Dynamic Route — /products/[id]
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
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
      </div>
    </main>
  );
}
