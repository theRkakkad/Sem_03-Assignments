import Link from "next/link";

export default function Footer() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <h2 className="text-base font-bold tracking-tight text-slate-900">
              {storeName}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Quality everyday products crafted with clean design, durable
              materials, and timeless simplicity.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-medium">
            <Link
              href="/products"
              className="text-slate-600 hover:text-slate-900"
            >
              Products
            </Link>
            <Link
              href="/categories"
              className="text-slate-600 hover:text-slate-900"
            >
              Categories
            </Link>
            <Link
              href="/about"
              className="text-slate-600 hover:text-slate-900"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-slate-600 hover:text-slate-900"
            >
              Contact
            </Link>
            <Link
              href="/terms"
              className="text-slate-600 hover:text-slate-900"
            >
              Terms
            </Link>
            <Link
              href="/admin/products"
              className="text-slate-600 hover:text-slate-900"
            >
              Admin
            </Link>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-xs text-slate-500">
          © 2026 {storeName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
