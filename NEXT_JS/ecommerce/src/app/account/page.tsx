import { Suspense } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";

async function AccountRequestInfo() {
  // `new Date()` must run after request data is awaited, otherwise the
  // prerender bails out with "unstable value new Date() while prerendering".
  await connection();
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme")?.value ?? "default";
  const renderedAt = new Date().toISOString();

  return (
    <dl className="mt-6 grid gap-4 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Rendering Mode
        </dt>
        <dd className="mt-1 text-sm font-semibold text-emerald-700">
          Dynamic Rendering
        </dd>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Theme Cookie
        </dt>
        <dd className="mt-1 font-mono text-sm font-semibold text-slate-900">
          {theme}
        </dd>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Rendered At
        </dt>
        <dd className="mt-1 font-mono text-xs font-semibold text-slate-900">
          {renderedAt}
        </dd>
      </div>
    </dl>
  );
}

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
        <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
          Dynamic Rendering — /account
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
          My Account
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          This Server Component reads request cookies using{" "}
          <code>cookies()</code> from <code>next/headers</code>, so it is
          rendered dynamically on each request.
        </p>

        <Suspense
          fallback={
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm text-slate-500">
              Reading request details...
            </div>
          }
        >
          <AccountRequestInfo />
        </Suspense>
      </div>
    </div>
  );
}
