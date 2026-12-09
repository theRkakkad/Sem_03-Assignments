import mongoose, { Schema, type Model } from "mongoose";

export interface ProductDocument {
  _id: mongoose.Types.ObjectId;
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
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<ProductDocument>(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    slug: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    stock: {
      type: Number,
      default: 0,
      min: [0, "Stock cannot be negative"],
    },
    category: {
      type: String,
      trim: true,
      default: "General",
    },
    subcategory: {
      type: String,
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
      default: "Store",
    },
    image: {
      type: String,
      trim: true,
      default: "/images/logo.png",
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    reviewCount: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const ProductModel: Model<ProductDocument> =
  (mongoose.models.Product as Model<ProductDocument> | undefined) ??
  mongoose.model<ProductDocument>("Product", ProductSchema);

export default ProductModel;
