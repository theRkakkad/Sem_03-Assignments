"use client";

export default function ProductsError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-rose-200 bg-white p-8 shadow-xs sm:p-10">
      <span className="inline-block rounded-full bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700">
        Error State
      </span>
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
        Something went wrong!
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Unable to load product data from the server right now. Please make sure
        the Express API server is running and try again.
      </p>
      <div className="mt-6">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
