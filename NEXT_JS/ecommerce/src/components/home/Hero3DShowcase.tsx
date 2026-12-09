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
        className="animate-glow-pulse absolute -inset-4 rounded-3xl bg-gradient-to-tr from-emerald-500/30 via-teal-400/20 to-indigo-500/30 blur-2xl"
      />

      <TiltCard3D className="animate-float-slow">
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900/90 p-5 text-white shadow-2xl backdrop-blur-xl">
          <div className="mb-4 flex items-center justify-between text-xs">
            <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 font-semibold text-emerald-300">
              {current.category}
            </span>
            <span className="font-mono text-slate-300">
              ★ {current.rating}
            </span>
          </div>

          <Link href={`/products/${current.id}`} className="block group">
            <div className="relative h-56 w-full overflow-hidden rounded-xl bg-slate-800">
              <Image
                src={current.image}
                alt={current.name}
                fill
                sizes="384px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium uppercase tracking-wider text-emerald-400">
                {current.brand}
              </p>
              <h3 className="mt-1 line-clamp-1 text-lg font-bold text-white">
                {current.name}
              </h3>
              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="text-xl font-bold text-white">
                  ${current.price.toFixed(2)}
                </span>
                <span className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors group-hover:bg-emerald-500 group-hover:text-slate-950">
                  View Details →
                </span>
              </div>
            </div>
          </Link>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
            <div className="flex gap-1.5">
              {products.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${p.name}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === activeIndex
                      ? "w-6 bg-emerald-400"
                      : "w-2 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="text-xs font-semibold text-emerald-300 hover:text-emerald-200"
            >
              Next Item →
            </button>
          </div>
        </div>
      </TiltCard3D>
    </div>
  );
}
