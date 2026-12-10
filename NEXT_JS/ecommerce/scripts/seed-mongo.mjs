#!/usr/bin/env node
/**
 * One-time MongoDB Atlas seed from products.json (6,853 products).
 *
 * Usage:
 *   MONGODB_URI="mongodb+srv://..." npm run seed
 *   MONGODB_URI="mongodb+srv://..." npm run seed -- --force
 *
 * Idempotent: exits early when the collection already has documents
 * unless --force is passed (which replaces the collection contents).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const datasetPath = path.join(__dirname, "..", "products.json");
const FORCE = process.argv.includes("--force");
const BATCH_SIZE = 500;

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is not set. Refusing to seed.");
  process.exit(1);
}
if (/127\.0\.0\.1|localhost/.test(uri)) {
  console.error("MONGODB_URI points at localhost; a cloud Atlas URI is required.");
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(datasetPath, "utf-8"));
if (!Array.isArray(raw) || raw.length === 0) {
  console.error("products.json is missing or empty.");
  process.exit(1);
}

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, trim: true },
    description: { type: String, trim: true, default: "" },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    category: { type: String, trim: true, default: "General" },
    subcategory: { type: String, trim: true },
    legacyId: { type: Number, index: true },
    brand: { type: String, trim: true, default: "Store" },
    image: { type: String, trim: true, default: "/images/logo.png" },
    rating: { type: Number, default: 0 },
    reviewCount: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Product =
  mongoose.models.Product ?? mongoose.model("Product", productSchema);

function normalize(item) {
  return {
    legacyId: Number.isFinite(Number(item.id)) ? Number(item.id) : undefined,
    name: String(item.name ?? "Untitled product").trim(),
    slug: String(item.slug ?? "").trim() || undefined,
    description: String(item.description ?? "").trim(),
    price: Number(item.price) || 0,
    stock: Number(item.stock) || 0,
    category: String(item.category ?? "General").trim(),
    subcategory: item.subcategory ? String(item.subcategory).trim() : undefined,
    brand: String(item.brand ?? "Store").trim(),
    image: String(item.image ?? "/images/logo.png").trim(),
    rating: Number(item.rating) || 0,
    reviewCount: Number(item.reviewCount) || 0,
    isFeatured: Boolean(item.isFeatured),
    isActive: item.isActive !== false,
  };
}

async function main() {
  console.log(`Connecting to MongoDB Atlas...`);
  await mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 15000 });
  console.log(`Connected to database "${mongoose.connection.name}".`);

  const existing = await Product.estimatedDocumentCount();
  console.log(`Collection currently holds ${existing} document(s).`);

  if (existing > 0 && !FORCE) {
    console.log("Collection is not empty — nothing to do. Use --force to reseed.");
    return;
  }

  if (FORCE && existing > 0) {
    console.log("Dropping existing collection (--force)...");
    await Product.collection.drop().catch((err) => {
      if (err?.codeName !== "NamespaceNotFound") throw err;
    });
  }

  const docs = raw.map(normalize);
  let inserted = 0;

  for (let i = 0; i < docs.length; i += BATCH_SIZE) {
    const batch = docs.slice(i, i + BATCH_SIZE);
    const result = await Product.insertMany(batch, { ordered: false });
    inserted += result.length;
    process.stdout.write(`\rSeeded ${inserted}/${docs.length}`);
  }

  process.stdout.write("\n");
  const total = await Product.estimatedDocumentCount();
  console.log(`Seed complete. Collection now holds ${total} document(s).`);

  const sample = await Product.findOne().sort({ _id: 1 }).lean();
  console.log(`Sample: ${sample?.name} (${sample?.category})`);
}

main()
  .catch((err) => {
    console.error("\nSeed failed:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.connection.close().catch(() => {});
  });
