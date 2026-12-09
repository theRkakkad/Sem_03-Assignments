import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import ProductModel, { type ProductDocument } from "@/models/Product";
import type { Product, ProductsApiResponse } from "@/types/product";

export interface FetchProductsParams {
  category?: string;
  subCategory?: string;
  page?: string;
  limit?: string;
}

export interface ProductMutationInput {
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  image: string;
}

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function serializeProduct(
  doc: Omit<ProductDocument, "_id"> & { _id: mongoose.Types.ObjectId | string }
): Product {
  return {
    id: String(doc._id),
    name: doc.name,
    slug: doc.slug,
    description: doc.description ?? "",
    price: doc.price,
    stock: doc.stock ?? 0,
    category: doc.category ?? "General",
    subcategory: doc.subcategory,
    brand: doc.brand ?? "Store",
    image: doc.image ?? "/images/logo.png",
    rating: doc.rating ?? 0,
    reviewCount: doc.reviewCount ?? 0,
    isFeatured: doc.isFeatured ?? false,
    isActive: doc.isActive ?? true,
    createdAt:
      doc.createdAt instanceof Date
        ? doc.createdAt.toISOString()
        : doc.createdAt
          ? String(doc.createdAt)
          : undefined,
    updatedAt:
      doc.updatedAt instanceof Date
        ? doc.updatedAt.toISOString()
        : doc.updatedAt
          ? String(doc.updatedAt)
          : undefined,
  };
}

export async function getProducts(
  params: FetchProductsParams = {}
): Promise<ProductsApiResponse> {
  await connectToDatabase();

  const filter: Record<string, unknown> = {};

  if (params.category && params.category.trim() !== "") {
    filter.category = {
      $regex: `^${escapeRegex(params.category.trim())}$`,
      $options: "i",
    };
  }

  if (params.subCategory && params.subCategory.trim() !== "") {
    filter.subcategory = {
      $regex: `^${escapeRegex(params.subCategory.trim())}$`,
      $options: "i",
    };
  }

  const parsedPage = Number.parseInt(String(params.page || "1"), 10);
  const parsedLimit = Number.parseInt(String(params.limit || "12"), 10);

  const pageSize =
    Number.isNaN(parsedLimit) || parsedLimit < 1
      ? 12
      : Math.min(parsedLimit, 100);

  const totalProducts = await ProductModel.countDocuments(filter);
  const totalPages = Math.max(1, Math.ceil(totalProducts / pageSize));
  const currentPage =
    Number.isNaN(parsedPage) || parsedPage < 1
      ? 1
      : Math.min(parsedPage, totalPages);

  const docs = await ProductModel.find(filter)
    .sort({ createdAt: -1 })
    .skip((currentPage - 1) * pageSize)
    .limit(pageSize)
    .lean();

  return {
    success: true,
    data: docs.map((doc) => serializeProduct(doc)),
    pagination: {
      currentPage,
      pageSize,
      totalProducts,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1,
    },
  };
}

export async function getProductById(id: string): Promise<Product | null> {
  await connectToDatabase();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const doc = await ProductModel.findById(id).lean();
  return doc ? serializeProduct(doc) : null;
}

export async function createProductService(
  data: ProductMutationInput
): Promise<Product> {
  await connectToDatabase();

  const created = await ProductModel.create({
    name: data.name,
    slug: toSlug(data.name),
    description: data.description,
    price: data.price,
    category: data.category,
    stock: data.stock,
    image: data.image,
  });

  return serializeProduct(created.toObject());
}

export async function replaceProductService(
  id: string,
  data: ProductMutationInput
): Promise<Product | null> {
  await connectToDatabase();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const updated = await ProductModel.findByIdAndUpdate(
    id,
    {
      name: data.name,
      slug: toSlug(data.name),
      description: data.description,
      price: data.price,
      category: data.category,
      stock: data.stock,
      image: data.image,
    },
    { new: true, runValidators: true }
  ).lean();

  return updated ? serializeProduct(updated) : null;
}

export async function patchProductService(
  id: string,
  data: Partial<ProductMutationInput>
): Promise<Product | null> {
  await connectToDatabase();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return null;
  }

  const updateFields: Record<string, unknown> = { ...data };
  if (typeof data.name === "string") {
    updateFields.slug = toSlug(data.name);
  }

  const updated = await ProductModel.findByIdAndUpdate(
    id,
    { $set: updateFields },
    { new: true, runValidators: true }
  ).lean();

  return updated ? serializeProduct(updated) : null;
}

export async function deleteProductService(id: string): Promise<boolean> {
  await connectToDatabase();

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return false;
  }

  const deleted = await ProductModel.findByIdAndDelete(id);
  return Boolean(deleted);
}
