import express from "express";
import fs from "fs";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

if (!process.env.MONGODB_URI) {
  const localEnvPath = path.join(__dirname, "..", ".env.local");
  if (fs.existsSync(localEnvPath)) {
    const envContent = fs.readFileSync(localEnvPath, "utf-8");
    const match = envContent.match(/^MONGODB_URI=(.+)$/m);
    if (match) {
      process.env.MONGODB_URI = match[1].trim();
    }
  }
}

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, trim: true },
    description: { type: String, trim: true, default: "" },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    category: { type: String, trim: true, default: "General" },
    subcategory: { type: String, trim: true },
    brand: { type: String, trim: true, default: "Store" },
    image: { type: String, trim: true, default: "/images/logo.png" },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);

function serializeProduct(doc) {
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
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
  };
}

function toSlug(name) {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// GET /products - Filtering (category, subCategory) + Pagination (page, limit)
app.get("/products", async (req, res, next) => {
  try {
    const { category, subCategory, page, limit } = req.query;
    const filter = {};

    if (typeof category === "string" && category.trim() !== "") {
      filter.category = {
        $regex: `^${escapeRegex(category.trim())}$`,
        $options: "i",
      };
    }

    if (typeof subCategory === "string" && subCategory.trim() !== "") {
      filter.subcategory = {
        $regex: `^${escapeRegex(subCategory.trim())}$`,
        $options: "i",
      };
    }

    const parsedPage = Number.parseInt(String(page || "1"), 10);
    const parsedLimit = Number.parseInt(String(limit || "12"), 10);

    const pageSize =
      Number.isNaN(parsedLimit) || parsedLimit < 1
        ? 12
        : Math.min(parsedLimit, 100);

    const totalProducts = await Product.countDocuments(filter);
    const totalPages = Math.max(1, Math.ceil(totalProducts / pageSize));
    const currentPage =
      Number.isNaN(parsedPage) || parsedPage < 1
        ? 1
        : Math.min(parsedPage, totalPages);

    const docs = await Product.find(filter)
      .sort({ createdAt: -1 })
      .skip((currentPage - 1) * pageSize)
      .limit(pageSize)
      .lean();

    res.json({
      success: true,
      data: docs.map(serializeProduct),
      pagination: {
        currentPage,
        pageSize,
        totalProducts,
        totalPages,
        hasNextPage: currentPage < totalPages,
        hasPreviousPage: currentPage > 1,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /products/:id - Product detail by MongoDB ObjectId
app.get("/products/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const doc = await Product.findById(id).lean();
    if (!doc) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.json({
      success: true,
      data: serializeProduct(doc),
    });
  } catch (err) {
    return next(err);
  }
});

// POST /products - Create a new product in MongoDB
app.post("/products", async (req, res, next) => {
  try {
    const { name, description, price, category, stock, image } = req.body;

    if (
      !name ||
      !description ||
      price == null ||
      !category ||
      stock == null ||
      !image
    ) {
      return res.status(400).json({
        success: false,
        message: "Missing required product fields",
      });
    }

    const created = await Product.create({
      name: String(name).trim(),
      slug: toSlug(name),
      description: String(description).trim(),
      price: Number(price),
      stock: Number.parseInt(String(stock), 10),
      category: String(category).trim(),
      image: String(image).trim(),
    });

    return res.status(201).json({
      success: true,
      data: serializeProduct(created.toObject()),
    });
  } catch (err) {
    return next(err);
  }
});

// PUT /products/:id - Update an existing product in MongoDB
app.put("/products/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const { name, description, price, category, stock, image } = req.body;
    const updateFields = {};

    if (name != null) {
      updateFields.name = String(name).trim();
      updateFields.slug = toSlug(name);
    }
    if (description != null)
      updateFields.description = String(description).trim();
    if (price != null) updateFields.price = Number(price);
    if (stock != null) updateFields.stock = Number.parseInt(String(stock), 10);
    if (category != null) updateFields.category = String(category).trim();
    if (image != null) updateFields.image = String(image).trim();

    const updated = await Product.findByIdAndUpdate(
      id,
      { $set: updateFields },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.json({
      success: true,
      data: serializeProduct(updated),
    });
  } catch (err) {
    return next(err);
  }
});

// DELETE /products/:id - Delete an existing product from MongoDB
app.delete("/products/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.json({
      success: true,
      message: "Product deleted",
    });
  } catch (err) {
    return next(err);
  }
});

// Error-handling middleware
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err, req, res, _next) => {
  console.error("Server error:", err);
  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

async function startServer() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.error("MONGODB_URI environment variable is missing.");
    process.exit(1);
  }

  await mongoose.connect(mongoUri);
  console.log("Connected to MongoDB via MONGODB_URI");

  app.listen(PORT, () => {
    console.log(`Express API server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start Express server:", err);
  process.exit(1);
});
