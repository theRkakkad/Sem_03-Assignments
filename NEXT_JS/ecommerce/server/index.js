import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());

// Load existing 6,853-product dataset without duplicating it
const productsPath = path.join(__dirname, "..", "products.json");
let products = [];

try {
  const rawData = fs.readFileSync(productsPath, "utf-8");
  products = JSON.parse(rawData);
  console.log(`Loaded ${products.length} products from products.json`);
} catch (err) {
  console.error("Failed to load products.json:", err.message);
  process.exit(1);
}

function saveProducts() {
  fs.writeFileSync(productsPath, JSON.stringify(products, null, 2), "utf-8");
}

function toSlug(name) {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// GET /products - Filtering (category, subCategory) + Pagination (page, limit)
app.get("/products", (req, res, next) => {
  try {
    const { category, subCategory, page, limit } = req.query;

    let filtered = products;

    if (typeof category === "string" && category.trim() !== "") {
      const targetCategory = category.trim().toLowerCase();
      filtered = filtered.filter(
        (p) => String(p.category || "").toLowerCase() === targetCategory
      );
    }

    if (typeof subCategory === "string" && subCategory.trim() !== "") {
      const targetSubCategory = subCategory.trim().toLowerCase();
      filtered = filtered.filter(
        (p) => String(p.subcategory || "").toLowerCase() === targetSubCategory
      );
    }

    const parsedPage = Number.parseInt(String(page || "1"), 10);
    const parsedLimit = Number.parseInt(String(limit || "12"), 10);

    const pageSize =
      Number.isNaN(parsedLimit) || parsedLimit < 1
        ? 12
        : Math.min(parsedLimit, 100);

    const totalProducts = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalProducts / pageSize));

    const currentPage =
      Number.isNaN(parsedPage) || parsedPage < 1
        ? 1
        : Math.min(parsedPage, totalPages);

    const startIndex = (currentPage - 1) * pageSize;
    const data = filtered.slice(startIndex, startIndex + pageSize);

    res.json({
      success: true,
      data,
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

// GET /products/:id - Product detail by ID
app.get("/products/:id", (req, res, next) => {
  try {
    const { id } = req.params;
    const product = products.find((p) => String(p.id) === String(id));

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.json({
      success: true,
      data: product,
    });
  } catch (err) {
    return next(err);
  }
});

// POST /products - Create a new product
app.post("/products", (req, res, next) => {
  try {
    const { name, description, price, category, stock, image } = req.body;

    if (!name || !description || price == null || !category || stock == null || !image) {
      return res.status(400).json({
        success: false,
        message: "Missing required product fields",
      });
    }

    const nextId =
      products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;

    const newProduct = {
      id: nextId,
      name: String(name).trim(),
      slug: toSlug(name),
      description: String(description).trim(),
      price: Number(price),
      stock: Number.parseInt(String(stock), 10),
      category: String(category).trim(),
      subcategory: "general",
      brand: "Store",
      image: String(image).trim(),
      rating: 0,
      reviewCount: 0,
      isFeatured: false,
      isActive: true,
    };

    products.unshift(newProduct);
    saveProducts();

    return res.status(201).json({
      success: true,
      data: newProduct,
    });
  } catch (err) {
    return next(err);
  }
});

// PUT /products/:id - Update an existing product
app.put("/products/:id", (req, res, next) => {
  try {
    const { id } = req.params;
    const index = products.findIndex((p) => String(p.id) === String(id));

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const { name, description, price, category, stock, image } = req.body;
    const existing = products[index];

    const updatedProduct = {
      ...existing,
      name: name != null ? String(name).trim() : existing.name,
      slug: name != null ? toSlug(name) : existing.slug,
      description:
        description != null ? String(description).trim() : existing.description,
      price: price != null ? Number(price) : existing.price,
      stock:
        stock != null ? Number.parseInt(String(stock), 10) : existing.stock,
      category: category != null ? String(category).trim() : existing.category,
      image: image != null ? String(image).trim() : existing.image,
    };

    products[index] = updatedProduct;
    saveProducts();

    return res.json({
      success: true,
      data: updatedProduct,
    });
  } catch (err) {
    return next(err);
  }
});

// DELETE /products/:id - Delete an existing product
app.delete("/products/:id", (req, res, next) => {
  try {
    const { id } = req.params;
    const index = products.findIndex((p) => String(p.id) === String(id));

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    products.splice(index, 1);
    saveProducts();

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

app.listen(PORT, () => {
  console.log(`Express API server running on http://localhost:${PORT}`);
});
