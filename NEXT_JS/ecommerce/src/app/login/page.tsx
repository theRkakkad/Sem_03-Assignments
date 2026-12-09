import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-md px-6 py-16 sm:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
          <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
            Server-Side Redirect Destination
          </span>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
            Login Required
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            You were redirected here from <code>/dashboard</code> using{" "}
            <code>redirect(&quot;/login&quot;)</code> because the hardcoded{" "}
            <code>isLoggedIn</code> check is <code>false</code>.
          </p>
          <div className="mt-6">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
