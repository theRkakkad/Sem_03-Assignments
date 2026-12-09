import { redirect } from "next/navigation";

export default function DashboardPage() {
  const isLoggedIn = false;

  if (!isLoggedIn) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p className="mt-3 text-base text-slate-600">
            Welcome to your store dashboard.
          </p>
        </div>
      </div>
    </main>
  );
}
