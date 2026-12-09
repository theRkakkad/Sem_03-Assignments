"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createProduct,
  updateProduct,
  type ProductFormValues,
} from "@/app/admin/products/actions";
import {
  productSchema,
  type ProductSchemaInput,
} from "@/lib/validations/product";

interface ProductFormProps {
  mode: "create" | "edit";
  productId?: string;
  initialValues?: ProductSchemaInput;
}

export default function ProductForm({
  mode,
  productId,
  initialValues,
}: ProductFormProps) {
  const [isPending, startTransition] = useTransition();
  const [serverMessage, setServerMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ProductSchemaInput>({
    resolver: zodResolver(productSchema),
    defaultValues: initialValues ?? {
      name: "",
      description: "",
      price: undefined as unknown as number,
      category: "",
      stock: 0,
      image: "",
    },
  });

  const pending = isPending || isSubmitting;

  const onSubmit = (data: ProductSchemaInput) => {
    setServerMessage(null);

    const formData = new FormData();
    formData.set("name", data.name);
    formData.set("description", data.description);
    formData.set("price", String(data.price));
    formData.set("category", data.category);
    formData.set("stock", String(data.stock));
    formData.set("image", data.image);

    startTransition(async () => {
      const action =
        mode === "edit" && productId
          ? updateProduct.bind(null, productId)
          : createProduct;

      const result = await action(formData);

      if (result && !result.success) {
        setServerMessage(result.message);
        if (result.fieldErrors) {
          for (const [field, message] of Object.entries(result.fieldErrors)) {
            if (message) {
              setError(field as keyof ProductFormValues, {
                type: "server",
                message,
              });
            }
          }
        }
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {serverMessage && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
        >
          {serverMessage}
        </div>
      )}

      <div>
        <label
          htmlFor="name"
          className="block text-sm font-semibold text-slate-900"
        >
          Product Name
        </label>
        <input
          id="name"
          type="text"
          aria-describedby={errors.name ? "name-error" : undefined}
          {...register("name")}
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
          placeholder="e.g. Wireless Noise-Canceling Headphones"
        />
        {errors.name && (
          <p id="name-error" role="alert" className="mt-1.5 text-xs text-rose-600">
            {errors.name.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-semibold text-slate-900"
        >
          Description
        </label>
        <textarea
          id="description"
          rows={4}
          aria-describedby={errors.description ? "description-error" : undefined}
          {...register("description")}
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
          placeholder="Describe the product features and materials..."
        />
        {errors.description && (
          <p
            id="description-error"
            role="alert"
            className="mt-1.5 text-xs text-rose-600"
          >
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label
            htmlFor="price"
            className="block text-sm font-semibold text-slate-900"
          >
            Price ($)
          </label>
          <input
            id="price"
            type="number"
            step="0.01"
            aria-describedby={errors.price ? "price-error" : undefined}
            {...register("price", { valueAsNumber: true })}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            placeholder="49.99"
          />
          {errors.price && (
            <p
              id="price-error"
              role="alert"
              className="mt-1.5 text-xs text-rose-600"
            >
              {errors.price.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="stock"
            className="block text-sm font-semibold text-slate-900"
          >
            Stock Quantity
          </label>
          <input
            id="stock"
            type="number"
            step="1"
            aria-describedby={errors.stock ? "stock-error" : undefined}
            {...register("stock", { valueAsNumber: true })}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            placeholder="25"
          />
          {errors.stock && (
            <p
              id="stock-error"
              role="alert"
              className="mt-1.5 text-xs text-rose-600"
            >
              {errors.stock.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="category"
            className="block text-sm font-semibold text-slate-900"
          >
            Category
          </label>
          <input
            id="category"
            type="text"
            aria-describedby={errors.category ? "category-error" : undefined}
            {...register("category")}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
            placeholder="Electronics"
          />
          {errors.category && (
            <p
              id="category-error"
              role="alert"
              className="mt-1.5 text-xs text-rose-600"
            >
              {errors.category.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="image"
          className="block text-sm font-semibold text-slate-900"
        >
          Image URL
        </label>
        <input
          id="image"
          type="url"
          aria-describedby={errors.image ? "image-error" : undefined}
          {...register("image")}
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-900 focus:outline-none"
          placeholder="https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
        />
        {errors.image && (
          <p
            id="image-error"
            role="alert"
            className="mt-1.5 text-xs text-rose-600"
          >
            {errors.image.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {pending
            ? mode === "edit"
              ? "Saving..."
              : "Creating..."
            : mode === "edit"
              ? "Save Changes"
              : "Create Product"}
        </button>

        <Link
          href="/admin/products"
          className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
