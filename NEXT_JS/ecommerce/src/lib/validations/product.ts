import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Product name is required")
    .max(120, "Product name must be 120 characters or fewer"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters"),
  price: z
    .number({ message: "Price must be a valid number" })
    .positive("Price must be greater than 0"),
  category: z.string().trim().min(1, "Category is required"),
  stock: z
    .number({ message: "Stock must be a valid number" })
    .int("Stock must be a whole number")
    .min(0, "Stock cannot be negative"),
  image: z
    .string()
    .trim()
    .min(1, "Image URL is required")
    .url("Please enter a valid image URL"),
});

export const partialProductSchema = productSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided for update",
  });

export type ProductSchemaInput = z.infer<typeof productSchema>;
export type PartialProductSchemaInput = z.infer<typeof partialProductSchema>;
