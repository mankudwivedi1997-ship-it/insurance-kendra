import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { noContent, notFound, ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { insuranceCategorySchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const category = await prisma.insuranceCategory.findUnique({
      where: { id },
      include: { _count: { select: { companies: true, plans: true, leads: true } } }
    });

    if (!category) return notFound("Category not found");

    return ok(category);
  } catch (error) {
    return serverError(error);
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const payload = insuranceCategorySchema.partial().parse(await request.json());
    const category = await prisma.insuranceCategory.update({
      where: { id },
      data: payload,
      include: { _count: { select: { companies: true, plans: true, leads: true } } }
    });

    return ok(category);
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    await prisma.insuranceCategory.delete({ where: { id } });

    return noContent();
  } catch (error) {
    return serverError(error);
  }
}
