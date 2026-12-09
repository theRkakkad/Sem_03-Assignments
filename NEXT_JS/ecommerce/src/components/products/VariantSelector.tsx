"use client";

import { useState } from "react";
import type { ProductVariant } from "@/types/product";

interface VariantSelectorProps {
  variants: ProductVariant[];
}

export default function VariantSelector({ variants }: VariantSelectorProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    variants[0]?.id ?? ""
  );

  const selectedVariant = variants.find((v) => v.id === selectedVariantId);

  if (variants.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-900">Select Variant</h2>
        {selectedVariant && (
          <span className="text-xs font-medium text-emerald-700">
            Selected: {selectedVariant.name} ({selectedVariant.color})
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2.5">
        {variants.map((variant) => {
          const isSelected = variant.id === selectedVariantId;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => setSelectedVariantId(variant.id)}
              aria-pressed={isSelected}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
                isSelected
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {variant.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
