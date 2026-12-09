import { Suspense } from "react";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import Hero3DShowcase from "@/components/home/Hero3DShowcase";
import TiltCard3D from "@/components/ui/TiltCard3D";
import { getProducts } from "@/lib/services/product.service";

const spotlightCategories = [
  { name: "Electronics", tag: "Audio, Mobile & Tech", href: "/products?category=electronics" },
  { name: "Clothing", tag: "Tailored Everyday Wear", href: "/products?category=clothing" },
  { name: "Accessories", tag: "Bags, Watches & More", href: "/products?category=accessories" },
  { name: "Home", tag: "Warm Living Spaces", href: "/products?category=home" },
  { name: "Footwear", tag: "Crafted Comfort", href: "/products?category=footwear" },
  { name: "Gaming", tag: "Precision Gear", href: "/products?category=gaming" },
];

async function HomeCatalogSection() {
  await connection();
  const { data: products, pagination } = await getProducts({ limit: "6" });
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <>
      {/* Warm Editorial 3D Hero */}
      <section className="relative overflow-hidden rounded-[2rem] border border-stone-200/90 bg-gradient-to-br from-[#F4F0E8] via-[#FAF9F6] to-[#EFE8DE] p-8 shadow-sm sm:p-12 lg:p-16">
        <div
          aria-hidden="true"
          className="animate-glow-pulse pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#D97757]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-glow-pulse pointer-events-none absolute -right-24 -bottom-28 h-80 w-80 rounded-full bg-amber-200/30 blur-3xl"
        />

        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-300/80 bg-white/80 px-3.5 py-1 text-xs font-medium text-stone-700 backdrop-blur-xs">
              <span className="h-2 w-2 rounded-full bg-[#D97757]" />
              {pagination.totalProducts.toLocaleString()} Curated Objects in Stock
            </div>

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Objects crafted for{" "}
              <span className="italic text-[#B85D3B]">thoughtful</span>{" "}
              everyday living.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Welcome to {storeName}. Discover enduring materials, quiet
              utility, and tactile design across thousands of curated items.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-full bg-stone-900 px-7 py-3 text-sm font-semibold text-[#FAF9F6] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C26D4A]"
              >
                Explore Collection →
              </Link>
              <Link
                href="/categories"
                className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white/80 px-6 py-3 text-sm font-semibold text-stone-800 backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-400 hover:bg-white"
              >
                Browse Categories
              </Link>
              <Link
                href="/admin/products"
                className="inline-flex items-center justify-center rounded-full px-4 py-3 text-sm font-medium text-[#B85D3B] transition-colors hover:bg-[#D97757]/10"
              >
                Admin Studio →
              </Link>
            </div>
          </div>

          <Hero3DShowcase products={products.slice(0, 4)} />
        </div>
      </section>

      {/* Editorial Category Strip */}
      <section className="pt-14">
        <div className="mb-6 flex items-baseline justify-between border-b border-stone-200 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B85D3B]">
              Departments
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/categories"
            className="text-sm font-medium text-stone-600 transition-colors hover:text-[#B85D3B]"
          >
            View hierarchy →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {spotlightCategories.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group rounded-2xl border border-stone-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#D97757]/50 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-stone-900 group-hover:text-[#B85D3B]">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-500">{cat.tag}</p>
                </div>
                <span className="rounded-full bg-[#F4F1EA] px-3 py-1 text-xs font-medium text-stone-700 transition-colors group-hover:bg-[#D97757] group-hover:text-white">
                  Browse →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Grid with 3D Tilt */}
      <section className="pt-16 pb-8">
        <div className="mb-7 flex items-baseline justify-between border-b border-stone-200 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B85D3B]">
              Selection
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
              Featured Products
            </h2>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-stone-600 transition-colors hover:text-[#B85D3B]"
          >
            View all {pagination.totalProducts.toLocaleString()} →
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
            <p className="text-base font-semibold text-stone-900">
              No products in the database yet.
            </p>
            <Link
              href="/admin/products/new"
              className="mt-4 inline-flex rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C26D4A]"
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
                  className="group flex h-full flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 shadow-xs transition-all duration-300 hover:border-[#D97757]/50 hover:shadow-[0_20px_40px_-15px_rgba(28,25,23,0.12)]"
                >
                  <div>
                    <div className="relative mb-4 h-52 w-full overflow-hidden rounded-xl bg-[#F4F1EA]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B85D3B]">
                      <span>{product.brand}</span>
                      <span className="rounded-full bg-[#F4EFEA] px-2.5 py-0.5 text-stone-700">
                        {product.category}
                      </span>
                    </div>
                    <h3 className="mt-2 line-clamp-1 font-serif text-lg font-semibold text-stone-900 group-hover:text-[#B85D3B]">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-stone-600">
                      {product.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4">
                    <span className="font-mono text-base font-bold text-stone-900">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-xs font-medium text-stone-500">
                      ★ {product.rating} · {product.stock} left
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
          <div className="h-96 animate-pulse rounded-[2rem] bg-stone-200/70" />
        }
      >
        <HomeCatalogSection />
      </Suspense>
    </div>
  );
}
