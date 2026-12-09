import Image from "next/image";
import Link from "next/link";
import Navigation from "@/components/Navigation";

export default function Navbar() {
  const storeName =
    process.env.NEXT_PUBLIC_STORE_NAME || "My E-commerce Store";

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#FAF9F6]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link href="/" className="group flex items-center gap-3.5">
          <Image
            src="/images/logo.png"
            alt={`${storeName} logo`}
            width={40}
            height={40}
            priority
            className="rounded-xl border border-stone-200 bg-white object-contain p-1 shadow-xs transition-transform duration-200 group-hover:scale-105"
          />
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B85D3B]">
              Curated Atelier
            </p>
            <span className="font-serif text-xl font-semibold tracking-tight text-stone-900">
              {storeName}
            </span>
          </div>
        </Link>

        <Navigation />
      </div>
    </header>
  );
}
