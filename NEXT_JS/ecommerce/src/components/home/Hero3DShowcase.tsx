"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import TiltCard3D from "@/components/ui/TiltCard3D";
import type { Product } from "@/types/product";

interface Hero3DShowcaseProps {
  products: Product[];
}

export default function Hero3DShowcase({ products }: Hero3DShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (products.length === 0) {
    return null;
  }

  const current = products[activeIndex % products.length];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % products.length);
  };

  return (
    <div className="relative mx-auto w-full max-w-sm perspective-1000">
      <div
        aria-hidden="true"
        className="animate-glow-pulse absolute -inset-5 rounded-3xl bg-gradient-to-tr from-[#D97757]/25 via-amber-200/20 to-stone-400/20 blur-2xl"
      />

      <TiltCard3D className="animate-float-slow">
        <div className="relative overflow-hidden rounded-3xl border border-stone-200/90 bg-white/95 p-5 text-stone-900 shadow-[0_24px_60px_-15px_rgba(28,25,23,0.14)] backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between text-xs">
            <span className="rounded-full bg-[#F4EFEA] px-3 py-1 font-semibold text-[#B85D3B]">
              {current.category}
            </span>
            <span className="font-mono text-stone-500">
              ★ {current.rating}
            </span>
          </div>

          <Link href={`/products/${current.id}`} className="group block">
            <div className="relative h-56 w-full overflow-hidden rounded-2xl bg-[#F4F1EA]">
              <Image
                src={current.image}
                alt={current.name}
                fill
                sizes="384px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="mt-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B85D3B]">
                {current.brand}
              </p>
              <h3 className="mt-1 line-clamp-1 font-serif text-xl font-semibold text-stone-900">
                {current.name}
              </h3>
              <div className="mt-3.5 flex items-center justify-between border-t border-stone-100 pt-3.5">
                <span className="font-mono text-lg font-bold text-stone-900">
                  ${current.price.toFixed(2)}
                </span>
                <span className="rounded-full bg-stone-900 px-3.5 py-1.5 text-xs font-medium text-[#FAF9F6] transition-colors group-hover:bg-[#C26D4A]">
                  Inspect Piece →
                </span>
              </div>
            </div>
          </Link>

          <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3">
            <div className="flex gap-1.5">
              {products.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${p.name}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-6 bg-[#D97757]"
                      : "w-1.5 bg-stone-300 hover:bg-stone-400"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="text-xs font-semibold text-stone-600 transition-colors hover:text-[#B85D3B]"
            >
              Next in collection →
            </button>
          </div>
        </div>
      </TiltCard3D>
    </div>
  );
}
