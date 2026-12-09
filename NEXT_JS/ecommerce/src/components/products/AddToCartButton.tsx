"use client";

import { useState } from "react";

interface AddToCartButtonProps {
  productId: string;
  productName: string;
}

export default function AddToCartButton({
  productId,
  productName,
}: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    setAdded(true);
  };

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-slate-800 sm:w-auto"
      >
        {added ? "Added to Cart" : "Add to Cart"}
      </button>

      {added && (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800"
        >
          {productName} (ID: {productId}) was added to your cart preview.
        </p>
      )}
    </div>
  );
}
