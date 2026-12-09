import Link from "next/link";

const categories = [
  { label: "All Products", href: "/products" },
  { label: "Electronics", href: "/products?category=electronics" },
  { label: "Clothing", href: "/products?category=clothing" },
  { label: "Accessories", href: "/products?category=accessories" },
  { label: "Home", href: "/products?category=home" },
];

const subcategories = [
  {
    label: "Mobile",
    href: "/products?category=electronics&subCategory=mobile",
  },
  {
    label: "Laptops",
    href: "/products?category=electronics&subCategory=laptops",
  },
  {
    label: "Tablets",
    href: "/products?category=electronics&subCategory=tablets",
  },
  {
    label: "Monitors",
    href: "/products?category=electronics&subCategory=monitors",
  },
];

const brands = [
  { label: "Categories Directory", href: "/categories" },
  { label: "Electronics Hierarchy", href: "/categories/electronics" },
  { label: "Mobile Subcategory", href: "/categories/electronics/mobile" },
];

export default function ProductSidebar() {
  return (
    <aside className="w-full shrink-0 lg:w-64">
      <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Categories
          </h2>
          <ul className="mt-3 space-y-1.5">
            {categories.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-slate-100 pt-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Electronics Subcategories
          </h2>
          <ul className="mt-3 space-y-1.5">
            {subcategories.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-slate-100 pt-5">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Browse Routes
          </h2>
          <ul className="mt-3 space-y-1.5">
            {brands.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="block rounded-lg px-2.5 py-1.5 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
