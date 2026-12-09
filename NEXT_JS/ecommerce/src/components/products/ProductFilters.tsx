"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import TiltCard3D from "@/components/ui/TiltCard3D";
import type { Product } from "@/types/product";

interface ProductFiltersProps {
  initialProducts: Product[];
}

export default function ProductFilters({
  initialProducts,
}: ProductFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSubCategory, setSelectedSubCategory] = useState("all");

  const categories = Array.from(
    new Set(initialProducts.map((p) => p.category).filter(Boolean))
  ).sort();

  const subCategories = Array.from(
    new Set(
      initialProducts
        .map((p) => p.subcategory)
        .filter((sub): sub is string => Boolean(sub))
    )
  ).sort();

  const filteredProducts = initialProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());

    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    const matchesSubCategory =
      selectedSubCategory === "all" ||
      product.subcategory === selectedSubCategory;

    return matchesSearch && matchesCategory && matchesSubCategory;
  });

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedSubCategory("all");
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-stone-200/90 bg-[#F4F1EA]/70 p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B85D3B]">
            Client-Side Search &amp; Filter (Current Page)
          </h2>
          <span className="text-xs text-stone-500">
            Showing {filteredProducts.length} of {initialProducts.length} loaded
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by product name..."
            aria-label="Search products by name"
            className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#B85D3B] focus:outline-none"
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter by category"
            className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 focus:border-[#B85D3B] focus:outline-none"
          >
            <option value="all">All Categories (Page)</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={selectedSubCategory}
            onChange={(e) => setSelectedSubCategory(e.target.value)}
            aria-label="Filter by subcategory"
            className="rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 focus:border-[#B85D3B] focus:outline-none"
          >
            <option value="all">All Subcategories (Page)</option>
            {subCategories.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-[#F4F1EA]/60 p-8 text-center">
          <p className="font-serif text-lg font-semibold text-stone-900">
            No products match your search or filter criteria.
          </p>
          <p className="mt-1 text-sm text-stone-600">
            Try adjusting your search text or resetting the filters.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex rounded-full bg-stone-900 px-5 py-2 text-sm font-semibold text-[#FAF9F6] hover:bg-[#C26D4A]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <TiltCard3D key={product.id}>
              <Link
                href={`/products/${product.id}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs transition-all duration-300 hover:border-[#D97757]/50 hover:shadow-[0_20px_40px_-15px_rgba(28,25,23,0.12)]"
              >
                <div>
                  <div className="relative mb-4 h-44 w-full overflow-hidden rounded-xl bg-[#F4F1EA]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B85D3B]">
                    {product.brand} · {product.category}
                  </p>
                  <h2 className="mt-1 line-clamp-2 font-serif text-base font-semibold text-stone-900 group-hover:text-[#B85D3B]">
                    {product.name}
                  </h2>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-sm">
                  <span className="font-mono font-bold text-stone-900">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-stone-500">
                    ★ {product.rating} · Stock: {product.stock}
                  </span>
                </div>
              </Link>
            </TiltCard3D>
          ))}
        </div>
      )}
    </div>
  );
}
