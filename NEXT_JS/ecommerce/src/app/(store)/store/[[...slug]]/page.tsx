import { Suspense } from "react";
import Link from "next/link";

interface StoreOptionalCatchAllPageProps {
  params: Promise<{ slug?: string[] }>;
}

async function StoreSegmentsDisplay({
  params,
}: {
  params: StoreOptionalCatchAllPageProps["params"];
}) {
  const { slug } = await params;
  const isBaseRoute = !slug || slug.length === 0;
  const fullPath = isBaseRoute ? "/store" : `/store/${slug.join("/")}`;

  return (
    <>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
        {isBaseRoute ? "Store Home (Base Route)" : "Store Nested Section"}
      </h1>
      <p className="mt-3 text-base leading-relaxed text-slate-600">
        {isBaseRoute
          ? "You are viewing the base /store URL with no additional segments."
          : "You are viewing a nested /store route with optional catch-all segments."}
      </p>

      <div className="mt-8 space-y-6">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Route Mode &amp; Path
          </p>
          <p className="mt-1 text-sm font-medium text-emerald-700">
            {isBaseRoute ? "Base Route (/store)" : "Nested Route (/store/...)"}
          </p>
          <p className="mt-1 font-mono text-lg font-semibold text-slate-900">
            {fullPath}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Received Segments
          </p>
          {isBaseRoute ? (
            <p className="mt-2 text-sm text-slate-600">
              No additional segments provided (<code>slug</code> is{" "}
              <code>undefined</code>).
            </p>
          ) : (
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
          )}
        </div>
      </div>
    </>
  );
}

export default function StoreOptionalCatchAllPage({
  params,
}: StoreOptionalCatchAllPageProps) {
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
            Optional Catch-All Route — /store/[[...slug]]
          </span>

          <Suspense
            fallback={
              <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-500">
                Loading store route...
              </div>
            }
          >
            <StoreSegmentsDisplay params={params} />
          </Suspense>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/store"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              /store (base)
            </Link>
            <Link
              href="/store/electronics"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              /store/electronics
            </Link>
            <Link
              href="/store/electronics/mobile"
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
            >
              /store/electronics/mobile
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
