import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/admin";
import {
  createProductService,
  getProducts,
} from "@/lib/services/product.service";
import { productSchema } from "@/lib/validations/product";

function formatZodErrors(
  issues: { path: PropertyKey[]; message: string }[]
): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path[0] ? String(issue.path[0]) : "body";
    if (!errors[key]) {
      errors[key] = issue.message;
    }
  }
  return errors;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const category = searchParams.get("category")?.trim() || undefined;
    const subCategory = searchParams.get("subCategory")?.trim() || undefined;
    const page = searchParams.get("page")?.trim() || undefined;
    const limit = searchParams.get("limit")?.trim() || undefined;

    const result = await getProducts({
      category,
      subCategory,
      page,
      limit,
    });

    return NextResponse.json(
      {
        success: true,
        data: result.data,
        pagination: result.pagination,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("GET /api/products failed:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch products.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Malformed JSON request body.",
      },
      { status: 400 }
    );
  }

  try {
    const auth = await requireAdmin();
    if (!auth.authorized) {
      return NextResponse.json(
        {
          success: false,
          message: auth.message || "Forbidden: Admin access is required.",
        },
        { status: 403 }
      );
    }

    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid product data.",
          errors: formatZodErrors(parsed.error.issues),
        },
        { status: 400 }
      );
    }

    const created = await createProductService(parsed.data);

    revalidatePath("/products");
    revalidatePath("/admin/products");

    return NextResponse.json(
      {
        success: true,
        data: created,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/products failed:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to create product.",
      },
      { status: 500 }
    );
  }
}
