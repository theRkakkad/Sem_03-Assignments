import Link from "next/link";

export default function Footer() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <footer className="border-t border-stone-200 bg-stone-950 text-stone-300">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D97757]">
              Thoughtful Commerce
            </p>
            <h2 className="mt-1 font-serif text-xl font-semibold tracking-tight text-[#FAF9F6]">
              {storeName}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-400">
              Quality everyday products crafted with clean design, durable
              materials, and timeless simplicity.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium">
            <Link
              href="/products"
              className="text-stone-300 transition-colors hover:text-[#D97757]"
            >
              Products
            </Link>
            <Link
              href="/categories"
              className="text-stone-300 transition-colors hover:text-[#D97757]"
            >
              Categories
            </Link>
            <Link
              href="/about"
              className="text-stone-300 transition-colors hover:text-[#D97757]"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-stone-300 transition-colors hover:text-[#D97757]"
            >
              Contact
            </Link>
            <Link
              href="/terms"
              className="text-stone-300 transition-colors hover:text-[#D97757]"
            >
              Terms
            </Link>
            <Link
              href="/admin/products"
              className="text-stone-300 transition-colors hover:text-[#D97757]"
            >
              Admin
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-stone-800 pt-6 text-xs text-stone-500">
          <span>© 2026 {storeName}. All rights reserved.</span>
          <span>Designed with warm editorial minimalism</span>
        </div>
      </div>
    </footer>
  );
}
