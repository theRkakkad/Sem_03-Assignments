export interface ProductVariant {
  id: string;
  name: string;
  color: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  rating: number;
  stock: number;
  image: string;
  variants: ProductVariant[];
}
