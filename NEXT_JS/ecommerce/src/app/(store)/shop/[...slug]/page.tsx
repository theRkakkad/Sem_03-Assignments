import { Suspense } from "react";
import Link from "next/link";

interface ShopCatchAllPageProps {
  params: Promise<{ slug: string[] }>;
}

async function ShopSegmentsDisplay({
  params,
}: {
  params: ShopCatchAllPageProps["params"];
}) {
  const { slug } = await params;
  const fullPath = `/shop/${slug.join("/")}`;

  return (
    <div className="mt-8 space-y-6">
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Complete Category Path
        </p>
        <p className="mt-1 font-mono text-lg font-semibold text-slate-900">
          {fullPath}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Individual Segments ({slug.length})
        </p>
        <ol className="mt-3 flex flex-wrap gap-2">
          {slug.map((segment, index) => (
            <li
              key={`${segment}-${index}`}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-mono text-sm text-slate-800"
            >
              [{index}] {segment}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export default function ShopCatchAllPage({ params }: ShopCatchAllPageProps) {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="mb-6">
          <Link
            href="/"
            className="text-sm font-medium text-emerald-700 hover:underline"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            Catch-All Route — /shop/[...slug]
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            Shop Category Path
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            This catch-all route captures one or more URL segments into an array
            named <code>slug</code>.
          </p>

          <Suspense
            fallback={
              <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-500">
                Loading shop segments...
              </div>
            }
          >
            <ShopSegmentsDisplay params={params} />
          </Suspense>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/shop/electronics"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              /shop/electronics
            </Link>
            <Link
              href="/shop/electronics/mobile"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              /shop/electronics/mobile
            </Link>
            <Link
              href="/shop/electronics/mobile/android"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              /shop/electronics/mobile/android
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
