import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "101",
    name: "Minimalist Ceramic Mug",
    description:
      "Handcrafted stoneware mug with a matte neutral glaze, designed for comfortable everyday use.",
    price: 24.0,
    brand: "CraftHome",
    category: "Home & Living",
    rating: 4.8,
    stock: 18,
    image: "/images/logo.png",
    variants: [
      { id: "101-sand", name: "Sandstone Matte", color: "Sand", stock: 8 },
      { id: "101-slate", name: "Slate Charcoal", color: "Slate", stock: 6 },
      { id: "101-sage", name: "Sage Green", color: "Sage", stock: 4 },
    ],
  },
  {
    id: "123",
    name: "Wireless Studio Headphones",
    description:
      "Lightweight over-ear wireless headphones with balanced acoustic tuning and 30-hour battery life.",
    price: 149.0,
    brand: "Sony",
    category: "Electronics",
    rating: 4.9,
    stock: 12,
    image: "/images/logo.png",
    variants: [
      { id: "123-black", name: "Midnight Black", color: "Black", stock: 5 },
      { id: "123-silver", name: "Brushed Silver", color: "Silver", stock: 4 },
      { id: "123-navy", name: "Deep Navy", color: "Navy", stock: 3 },
    ],
  },
  {
    id: "456",
    name: "Everyday Canvas Tote",
    description:
      "Heavyweight organic cotton tote with reinforced handles and an interior pocket for daily essentials.",
    price: 38.0,
    brand: "NordicCarry",
    category: "Accessories",
    rating: 4.7,
    stock: 25,
    image: "/images/logo.png",
    variants: [
      { id: "456-natural", name: "Natural Ecru", color: "Ecru", stock: 12 },
      { id: "456-olive", name: "Field Olive", color: "Olive", stock: 8 },
      { id: "456-ink", name: "Ink Blue", color: "Blue", stock: 5 },
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
