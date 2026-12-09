import { Suspense } from "react";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import Hero3DShowcase from "@/components/home/Hero3DShowcase";
import TiltCard3D from "@/components/ui/TiltCard3D";
import { getProducts } from "@/lib/services/product.service";

const spotlightCategories = [
  { name: "Electronics", tag: "Audio, Mobile & Tech", href: "/products?category=electronics" },
  { name: "Clothing", tag: "Everyday Apparel", href: "/products?category=clothing" },
  { name: "Accessories", tag: "Bags, Watches & More", href: "/products?category=accessories" },
  { name: "Home", tag: "Modern Living", href: "/products?category=home" },
  { name: "Footwear", tag: "Comfort & Style", href: "/products?category=footwear" },
  { name: "Gaming", tag: "Setup & Gear", href: "/products?category=gaming" },
];

async function HomeCatalogSection() {
  await connection();
  const { data: products, pagination } = await getProducts({ limit: "6" });
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <>
      {/* 3D Interactive Dark Obsidian Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 p-8 text-white shadow-2xl sm:p-12 lg:p-14">
        <div
          aria-hidden="true"
          className="animate-glow-pulse pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-glow-pulse pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-teal-400/15 blur-3xl"
        />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {pagination.totalProducts.toLocaleString()} Live Products in MongoDB
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Elevate your{" "}
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 bg-clip-text text-transparent">
                everyday
              </span>{" "}
              essentials.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Welcome to {storeName}. Explore thousands of curated products with
              interactive 3D cards, instant search, and persistent MongoDB
              storage.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                Explore Collection →
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/10"
              >
                Browse Categories
              </Link>
              <Link
                href="/admin/products"
                className="inline-flex items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-200 transition-all hover:bg-emerald-500/20"
              >
                Admin Studio
              </Link>
            </div>
          </div>

          <Hero3DShowcase products={products.slice(0, 4)} />
        </div>
      </section>

      {/* Interactive Category Spotlight */}
      <section className="pt-12">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Shop by Category
          </h2>
          <Link
            href="/categories"
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            View hierarchy →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {spotlightCategories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">{cat.tag}</p>
                </div>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 transition-colors group-hover:bg-emerald-50 group-hover:text-emerald-700">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Live Featured Products Grid with 3D Tilt */}
      <section className="pt-14 pb-6">
        <div className="mb-6 flex items-baseline justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Featured Products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Hover over any card for interactive 3D tilt &amp; spotlight
            </p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            View all {pagination.totalProducts.toLocaleString()} →
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-base font-semibold text-slate-900">
              No products in the database yet.
            </p>
            <Link
              href="/admin/products/new"
              className="mt-4 inline-flex rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              + Add Your First Product
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <TiltCard3D key={product.id}>
                <Link
                  href={`/products/${product.id}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:border-emerald-300 hover:shadow-xl"
                >
                  <div>
                    <div className="relative mb-4 h-52 w-full overflow-hidden rounded-xl bg-slate-100">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-emerald-700">
                      <span>{product.brand}</span>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px]">
                        {product.category}
                      </span>
                    </div>
                    <h3 className="mt-2 line-clamp-1 text-lg font-bold text-slate-900 group-hover:text-emerald-700">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-lg font-extrabold text-slate-900">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      ★ {product.rating} · {product.stock} in stock
                    </span>
                  </div>
                </Link>
              </TiltCard3D>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-8 sm:px-8 sm:py-12">
      <Suspense
        fallback={
          <div className="h-96 animate-pulse rounded-3xl bg-slate-200" />
        }
      >
        <HomeCatalogSection />
      </Suspense>
    </div>
  );
}
