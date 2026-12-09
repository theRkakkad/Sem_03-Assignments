import Image from "next/image";
import Navigation from "@/components/Navigation";

const featuredProducts = [
  {
    id: 1,
    name: "Minimalist Ceramic Mug",
    category: "Home & Living",
    price: "$24.00",
    description: "Handcrafted stoneware mug with a matte neutral glaze.",
  },
  {
    id: 2,
    name: "Everyday Canvas Tote",
    category: "Accessories",
    price: "$38.00",
    description: "Heavyweight organic cotton tote built for daily essentials.",
  },
  {
    id: 3,
    name: "Desk Organizer Tray",
    category: "Workspace",
    price: "$32.00",
    description: "Clean solid ash wood tray for keys, pens, and accessories.",
  },
];

export default function Home() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-8 sm:py-16">
        {/* Store Identity & Navigation */}
        <header className="flex flex-col gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.png"
              alt={`${storeName} logo`}
              width={52}
              height={52}
              priority
              className="rounded-xl border border-slate-200 bg-white object-contain p-1 shadow-xs"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Online Storefront
              </p>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {storeName}
              </h1>
            </div>
          </div>

          <Navigation />
        </header>

        {/* Hero Section */}
        <section className="py-14 sm:py-20">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-12">
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              Curated Everyday Essentials
            </span>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Thoughtfully designed goods for modern living.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Welcome to {storeName}. Discover quality everyday products
              crafted with clean design, durable materials, and timeless
              simplicity.
            </p>
            <div className="mt-8">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-slate-800"
              >
                Explore Collection
              </button>
            </div>
          </div>
        </section>

        {/* Featured Products (Static Placeholder Content) */}
        <section className="pb-12">
          <div className="mb-6 flex items-baseline justify-between">
            <h3 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
              Featured Products
            </h3>
            <span className="text-sm text-slate-500">Static Preview</span>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="mb-4 flex h-40 items-center justify-center rounded-lg bg-slate-100 text-xs font-medium uppercase tracking-wider text-slate-400">
                    Product Preview
                  </div>
                  <p className="text-xs font-medium uppercase tracking-wider text-emerald-700">
                    {product.category}
                  </p>
                  <h4 className="mt-1 text-base font-semibold text-slate-900">
                    {product.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {product.description}
                  </p>
                </div>
                <p className="mt-5 border-t border-slate-100 pt-4 text-base font-semibold text-slate-900">
                  {product.price}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
