export interface ProductVariant {
  id: string;
  name: string;
  color: string;
  stock: number;
}

export interface Product {
  id: number | string;
  name: string;
  slug?: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  subcategory?: string;
  brand: string;
  image: string;
  rating: number;
  reviewCount?: number;
  isFeatured?: boolean;
  isActive?: boolean;
  variants?: ProductVariant[];
  createdAt?: string;
  updatedAt?: string;
}

export interface PaginationInfo {
  currentPage: number;
  pageSize: number;
  totalProducts: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ProductsApiResponse {
  success: boolean;
  data: Product[];
  pagination: PaginationInfo;
}
