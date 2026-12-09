export default function ProductDetailLoading() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
      <div className="mb-6 flex items-center justify-between">
        <div className="h-5 w-44 animate-pulse rounded-full bg-slate-200" />
        <div className="h-9 w-20 animate-pulse rounded-lg bg-slate-200" />
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6">
        <div className="grid gap-6 sm:grid-cols-[200px_1fr]">
          <div className="h-48 w-full animate-pulse rounded-xl bg-slate-200" />
          <div className="space-y-3">
            <div className="h-3 w-32 animate-pulse rounded bg-slate-200" />
            <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-200" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
            <div className="h-4 w-3/4 animate-pulse rounded bg-slate-100" />
            <div className="flex gap-3 pt-2">
              <div className="h-8 w-24 animate-pulse rounded bg-slate-200" />
              <div className="h-8 w-28 animate-pulse rounded-full bg-slate-200" />
              <div className="h-8 w-24 animate-pulse rounded-full bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
