export default function ProductsLoading() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
      <div className="h-5 w-36 animate-pulse rounded-full bg-slate-200" />
      <div className="mt-4 h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
      <div className="mt-3 h-4 w-80 animate-pulse rounded bg-slate-100" />

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <div className="mb-4 h-44 w-full animate-pulse rounded-lg bg-slate-100" />
            <div className="h-3 w-24 animate-pulse rounded bg-slate-200" />
            <div className="mt-2 h-5 w-40 animate-pulse rounded bg-slate-200" />
            <div className="mt-4 flex justify-between border-t border-slate-100 pt-3">
              <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
              <div className="h-4 w-20 animate-pulse rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
