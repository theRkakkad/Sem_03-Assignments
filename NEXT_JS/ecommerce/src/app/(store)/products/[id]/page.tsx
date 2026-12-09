import { Suspense } from "react";
import { connection } from "next/server";
import Image from "next/image";
import { notFound } from "next/navigation";
import BackButton from "@/components/BackButton";
import AddToCartButton from "@/components/products/AddToCartButton";
import InteractiveWrapper from "@/components/products/InteractiveWrapper";
import ProductExtraInfo from "@/components/products/ProductExtraInfo";
import QuantitySelector from "@/components/products/QuantitySelector";
import VariantSelector from "@/components/products/VariantSelector";
import TiltCard3D from "@/components/ui/TiltCard3D";
import {
  getProductById,
  getProducts,
} from "@/lib/services/product.service";

export async function generateStaticParams() {
  try {
    const result = await getProducts({ limit: "5" });
    if (result.data.length > 0) {
      return result.data.map((product) => ({
        id: String(product.id),
      }));
    }
  } catch {
    // Fall back to a placeholder param when database is unavailable at build time
  }
  return [{ id: "placeholder" }];
}

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

async function ProductDetailsContent({
  params,
}: {
  params: ProductDetailPageProps["params"];
}) {
  await connection();
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <InteractiveWrapper>
        <div className="grid gap-6 sm:grid-cols-[200px_1fr]">
          <TiltCard3D>
            <div className="relative h-48 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
          </TiltCard3D>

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

            <div className="flex flex-wrap items-center gap-4 pt-2 text-sm">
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
        <VariantSelector variants={product.variants ?? []} />
        <QuantitySelector />
        <AddToCartButton
          productId={String(product.id)}
          productName={product.name}
        />
      </div>

      <Suspense
        fallback={
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-500">
            Loading additional product specifications...
          </div>
        }
      >
        <ProductExtraInfo product={product} />
      </Suspense>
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
          Product Details — Express API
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
