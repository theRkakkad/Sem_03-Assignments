import ContactActions from "@/components/ContactActions";
import Navigation from "@/components/Navigation";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-4xl px-6 py-12 sm:px-8 sm:py-16">
        <div className="mb-8 border-b border-slate-200 pb-6">
          <Navigation />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
          <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            Customer Support
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
            Contact Us
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Have a question about our store? Reach out to our support team on
            this static route (<code>/contact</code>) inside the{" "}
            <code>(support)</code> route group.
          </p>

          <ContactActions />
        </div>
      </div>
    </main>
  );
}
