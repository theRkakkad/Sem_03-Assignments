"use client";

import { useState } from "react";

export default function QuantitySelector() {
  const [quantity, setQuantity] = useState<number>(1);

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  return (
    <div className="space-y-2">
      <h2 className="text-sm font-semibold text-slate-900">Quantity</h2>
      <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
        <button
          type="button"
          onClick={handleDecrease}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
          className="px-3.5 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          −
        </button>
        <span
          aria-live="polite"
          className="min-w-[3rem] border-x border-slate-200 px-4 py-2 text-center text-sm font-semibold text-slate-900"
        >
          {quantity}
        </span>
        <button
          type="button"
          onClick={handleIncrease}
          aria-label="Increase quantity"
          className="px-3.5 py-2 text-base font-semibold text-slate-700 hover:bg-slate-50"
        >
          +
        </button>
      </div>
    </div>
  );
}
