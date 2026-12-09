import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import AddToCartButton from "@/components/products/AddToCartButton";
import InteractiveWrapper from "@/components/products/InteractiveWrapper";
import QuantitySelector from "@/components/products/QuantitySelector";
import VariantSelector from "@/components/products/VariantSelector";
import { getProductById } from "@/lib/products";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

async function ProductDetailsContent({
  params,
}: {
  params: ProductDetailPageProps["params"];
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Product Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          No product matched ID <code className="font-mono">{id}</code>.
        </p>
        <div className="mt-6">
          <Link
            href="/products"
            className="inline-flex items-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <InteractiveWrapper>
        <div className="grid gap-6 sm:grid-cols-[180px_1fr]">
          <div className="flex items-center justify-center rounded-xl border border-slate-200 bg-white p-6">
            <Image
              src={product.image}
              alt={product.name}
              width={120}
              height={120}
              className="object-contain"
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
              <span>{product.brand}</span>
              <span>·</span>
              <span>{product.category}</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {product.name}
            </h1>

            <p className="text-sm leading-relaxed text-slate-600">
              {product.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-sm">
              <span className="text-2xl font-bold text-slate-900">
                ${product.price.toFixed(2)}
              </span>
              <span className="rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-800">
                Rating: {product.rating} / 5
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-700">
                In Stock: {product.stock}
              </span>
            </div>
          </div>
        </div>
      </InteractiveWrapper>

      <div className="space-y-6 rounded-xl border border-slate-200 bg-slate-50 p-6">
        <VariantSelector variants={product.variants} />
        <QuantitySelector />
        <AddToCartButton productId={product.id} productName={product.name} />
      </div>
    </div>
  );
}

export default function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          Product Details — Server &amp; Client Components
        </span>
        <BackButton />
      </div>

      <Suspense
        fallback={
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
            Loading product details...
          </div>
        }
      >
        <ProductDetailsContent params={params} />
      </Suspense>
    </div>
  );
}
