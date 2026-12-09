import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";

export default function Navbar() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt={`${storeName} logo`}
            width={44}
            height={44}
            priority
            className="rounded-xl border border-slate-200 bg-white object-contain p-1 shadow-xs"
          />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              Online Storefront
            </p>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              {storeName}
            </span>
          </div>
        </Link>

        <Navigation />
      </div>
    </header>
  );
}
