import {
  createProductApi,
  deleteProductApi,
  fetchProductById,
  fetchProducts,
  updateProductApi,
  type FetchProductsParams,
  type ProductMutationInput,
} from "@/lib/api";
import type { Product, ProductsApiResponse } from "@/types/product";

export async function getProducts(
  params: FetchProductsParams = {}
): Promise<ProductsApiResponse> {
  return fetchProducts(params);
}

export async function getProductById(
  id: string,
  options?: { noStore?: boolean }
): Promise<Product | null> {
  return fetchProductById(id, options);
}

export async function createProductService(
  data: ProductMutationInput
): Promise<Product> {
  return createProductApi(data);
}

export async function replaceProductService(
  id: string,
  data: ProductMutationInput
): Promise<Product | null> {
  return updateProductApi(id, data);
}

export async function patchProductService(
  id: string,
  data: Partial<ProductMutationInput>
): Promise<Product | null> {
  const existing = await fetchProductById(id, { noStore: true });
  if (!existing) {
    return null;
  }

  return updateProductApi(id, {
    name: data.name ?? existing.name,
    description: data.description ?? existing.description,
    price: data.price ?? existing.price,
    category: data.category ?? existing.category,
    stock: data.stock ?? existing.stock,
    image: data.image ?? existing.image,
  });
}

export async function deleteProductService(id: string): Promise<boolean> {
  return deleteProductApi(id);
}
