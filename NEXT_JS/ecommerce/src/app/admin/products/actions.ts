"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  createProductService,
  deleteProductService,
  getProductById,
  replaceProductService,
} from "@/lib/services/product.service";
import { requireAdmin } from "@/lib/auth/admin";
import { productSchema } from "@/lib/validations/product";

export interface ProductFormValues {
  name: string;
  description: string;
  price: string;
  category: string;
  stock: string;
  image: string;
}

export interface ProductActionResult {
  success: boolean;
  message: string;
  fieldErrors?: Partial<Record<keyof ProductFormValues, string>>;
  values?: ProductFormValues;
}

function extractFormValues(formData: FormData): ProductFormValues {
  return {
    name: String(formData.get("name") ?? ""),
    description: String(formData.get("description") ?? ""),
    price: String(formData.get("price") ?? ""),
    category: String(formData.get("category") ?? ""),
    stock: String(formData.get("stock") ?? ""),
    image: String(formData.get("image") ?? ""),
  };
}

function validateProductValues(values: ProductFormValues) {
  const parsedPrice =
    values.price.trim() === "" ? Number.NaN : Number(values.price);
  const parsedStock =
    values.stock.trim() === "" ? Number.NaN : Number(values.stock);

  const parsed = productSchema.safeParse({
    name: values.name,
    description: values.description,
    price: parsedPrice,
    category: values.category,
    stock: parsedStock,
    image: values.image,
  });

  if (!parsed.success) {
    const fieldErrors: Partial<Record<keyof ProductFormValues, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as keyof ProductFormValues | undefined;
      if (field && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return { ok: false as const, fieldErrors };
  }

  return { ok: true as const, data: parsed.data };
}

export async function createProduct(
  formData: FormData
): Promise<ProductActionResult> {
  const values = extractFormValues(formData);

  const auth = await requireAdmin();
  if (!auth.authorized) {
    return {
      success: false,
      message: auth.message || "Unauthorized: Admin access is required.",
      values,
    };
  }

  const validation = validateProductValues(values);
  if (!validation.ok) {
    return {
      success: false,
      message: "Please fix the validation errors below.",
      fieldErrors: validation.fieldErrors,
      values,
    };
  }

  try {
    await createProductService(validation.data);
  } catch {
    return {
      success: false,
      message: "Unable to create product. Please try again.",
      values,
    };
  }

  revalidatePath("/products");
  revalidatePath("/admin/products");
  redirect("/admin/products");
}

export async function updateProduct(
  id: string,
  formData: FormData
): Promise<ProductActionResult> {
  const values = extractFormValues(formData);

  const auth = await requireAdmin();
  if (!auth.authorized) {
    return {
      success: false,
      message: auth.message || "Unauthorized: Admin access is required.",
      values,
    };
  }

  try {
    const existing = await getProductById(id);
    if (!existing) {
      return {
        success: false,
        message: "Product not found.",
        values,
      };
    }
  } catch {
    return {
      success: false,
      message: "Unable to verify product before updating.",
      values,
    };
  }

  const validation = validateProductValues(values);
  if (!validation.ok) {
    return {
      success: false,
      message: "Please fix the validation errors below.",
      fieldErrors: validation.fieldErrors,
      values,
    };
  }

  try {
    const updated = await replaceProductService(id, validation.data);
    if (!updated) {
      return {
        success: false,
        message: "Product not found.",
        values,
      };
    }
  } catch {
    return {
      success: false,
      message: "Unable to update product. Please try again.",
      values,
    };
  }

  revalidatePath("/products");
  revalidatePath(`/products/${id}`);
  revalidatePath("/admin/products");
  revalidatePath(`/admin/products/${id}/edit`);
  redirect("/admin/products");
}

export async function deleteProduct(
  id: string
): Promise<{ success: boolean; message: string }> {
  const auth = await requireAdmin();
  if (!auth.authorized) {
    return {
      success: false,
      message: auth.message || "Unauthorized: Admin access is required.",
    };
  }

  try {
    const existing = await getProductById(id);
    if (!existing) {
      return {
        success: false,
        message: "Product not found or already deleted.",
      };
    }

    const deleted = await deleteProductService(id);
    if (!deleted) {
      return {
        success: false,
        message: "Product not found or already deleted.",
      };
    }
  } catch {
    return {
      success: false,
      message: "Unable to delete product. Please try again.",
    };
  }

  revalidatePath("/products");
  revalidatePath(`/products/${id}`);
  revalidatePath("/admin/products");
  redirect("/admin/products");
}
