import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/admin";
import {
  deleteProductService,
  getProductById,
  patchProductService,
  replaceProductService,
} from "@/lib/services/product.service";
import {
  partialProductSchema,
  productSchema,
} from "@/lib/validations/product";

interface RouteContext {
  params: Promise<{ id: string }>;
}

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

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const product = await getProductById(id, { noStore: true });

    if (!product) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: product,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("GET /api/products/[id] failed:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch product.",
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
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

    const { id } = await context.params;
    const existing = await getProductById(id, { noStore: true });
    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found.",
        },
        { status: 404 }
      );
    }

    const updated = await replaceProductService(id, parsed.data);

    revalidatePath("/products");
    revalidatePath(`/products/${id}`);
    revalidatePath("/admin/products");
    revalidatePath(`/admin/products/${id}/edit`);

    return NextResponse.json(
      {
        success: true,
        data: updated,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("PUT /api/products/[id] failed:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to update product.",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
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

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return NextResponse.json(
      {
        success: false,
        message: "Request body must be a JSON object.",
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

    const parsed = partialProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid partial product data.",
          errors: formatZodErrors(parsed.error.issues),
        },
        { status: 400 }
      );
    }

    const { id } = await context.params;
    const existing = await getProductById(id, { noStore: true });
    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found.",
        },
        { status: 404 }
      );
    }

    const updated = await patchProductService(id, parsed.data);

    revalidatePath("/products");
    revalidatePath(`/products/${id}`);
    revalidatePath("/admin/products");
    revalidatePath(`/admin/products/${id}/edit`);

    return NextResponse.json(
      {
        success: true,
        data: updated,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("PATCH /api/products/[id] failed:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to update product.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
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

    const { id } = await context.params;
    const existing = await getProductById(id, { noStore: true });
    if (!existing) {
      return NextResponse.json(
        {
          success: false,
          message: "Product not found.",
        },
        { status: 404 }
      );
    }

    await deleteProductService(id);

    revalidatePath("/products");
    revalidatePath(`/products/${id}`);
    revalidatePath("/admin/products");

    return new NextResponse(null, { status: 204 });
  } catch (err) {
    console.error("DELETE /api/products/[id] failed:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to delete product.",
      },
      { status: 500 }
    );
  }
}
