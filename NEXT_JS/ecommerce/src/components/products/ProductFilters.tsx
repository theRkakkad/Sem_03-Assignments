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
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Client-Side Search &amp; Filter (Current Page)
          </h2>
          <span className="text-xs text-slate-500">
            Filtering {filteredProducts.length} of {initialProducts.length}{" "}
            loaded products
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by product name..."
            aria-label="Search products by name"
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
          />

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filter by category"
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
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
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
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
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
          <p className="text-base font-semibold text-slate-900">
            No products match your search or filter criteria.
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try adjusting your search text or resetting the client-side filters.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-4 inline-flex rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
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
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:border-emerald-300 hover:shadow-xl"
              >
                <div>
                  <div className="relative mb-4 h-44 w-full overflow-hidden rounded-xl bg-slate-100">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    {product.brand} · {product.category}
                  </p>
                  <h2 className="mt-1 line-clamp-2 text-base font-semibold text-slate-900 group-hover:text-emerald-700">
                    {product.name}
                  </h2>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-sm">
                  <span className="font-bold text-slate-900">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-slate-600">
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
