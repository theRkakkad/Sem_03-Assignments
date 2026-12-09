import type { Product, ProductsApiResponse } from "@/types/product";

function getApiBaseUrl(): string {
  const baseUrl = process.env.API_BASE_URL;
  if (!baseUrl) {
    throw new Error("API_BASE_URL environment variable is not configured.");
  }
  return baseUrl;
}

export interface FetchProductsParams {
  category?: string;
  subCategory?: string;
  page?: string;
  limit?: string;
}

export async function fetchProducts(
  params: FetchProductsParams = {}
): Promise<ProductsApiResponse> {
  const baseUrl = getApiBaseUrl();
  const query = new URLSearchParams();

  if (params.category) query.set("category", params.category);
  if (params.subCategory) query.set("subCategory", params.subCategory);
  if (params.page) query.set("page", params.page);
  if (params.limit) query.set("limit", params.limit);

  const queryString = query.toString();
  const url = `${baseUrl}/products${queryString ? `?${queryString}` : ""}`;

  const response = await fetch(url, { next: { revalidate: 60 } });

  if (!response.ok) {
    throw new Error("Unable to fetch products from API.");
  }

  return response.json() as Promise<ProductsApiResponse>;
}

export async function fetchProductById(id: string): Promise<Product | null> {
  const baseUrl = getApiBaseUrl();
  const url = `${baseUrl}/products/${encodeURIComponent(id)}`;

  const response = await fetch(url, { next: { revalidate: 60 } });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Unable to fetch product details from API.");
  }

  const json = (await response.json()) as { success: boolean; data: Product };
  return json.data;
}
