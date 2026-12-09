"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ContactActions() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => {
      router.push("/");
    }, 800);
  };

  return (
    <div className="mt-8 space-y-4">
      <button
        type="button"
        onClick={handleSubmit}
        disabled={submitted}
        className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-slate-800 disabled:opacity-60"
      >
        {submitted ? "Submitting..." : "Submit Message"}
      </button>

      {submitted && (
        <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          Message submitted successfully! Redirecting to the homepage...
        </p>
      )}
    </div>
  );
}
