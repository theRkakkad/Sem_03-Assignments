import Link from "next/link";

const categories = [
  { label: "Electronics", href: "/categories/electronics" },
  { label: "Clothing", href: "/shop/clothing" },
  { label: "Accessories", href: "/shop/accessories" },
  { label: "Home & Living", href: "/shop/home-and-living" },
];

const subcategories = [
  { label: "Mobile", href: "/categories/electronics/mobile" },
  { label: "Laptops", href: "/shop/electronics/laptops" },
  { label: "Headphones", href: "/shop/electronics/headphones" },
  { label: "Smart Watches", href: "/shop/electronics/smart-watches" },
];

const brands = [
  { label: "Apple", href: "/products?search=apple" },
  { label: "Samsung", href: "/products?search=samsung" },
  { label: "Sony", href: "/products?search=sony" },
  { label: "Dell", href: "/products?search=dell" },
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
            Subcategories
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
            Brands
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
