import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { noContent, notFound, ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { insuranceCompanySchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const company = await prisma.insuranceCompany.findUnique({
      where: { id },
      include: { category: true, logo: true, _count: { select: { plans: true } } }
    });

    if (!company) return notFound("Company not found");

    return ok(company);
  } catch (error) {
    return serverError(error);
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const payload = insuranceCompanySchema.partial().parse(await request.json());
    const company = await prisma.insuranceCompany.update({
      where: { id },
      data: {
        ...payload,
        websiteUrl: payload.websiteUrl === undefined ? undefined : payload.websiteUrl || null,
        logoId: payload.logoId === undefined ? undefined : payload.logoId || null,
        categoryId: payload.categoryId === undefined ? undefined : payload.categoryId || null
      },
      include: { category: true, logo: true, _count: { select: { plans: true } } }
    });

    return ok(company);
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    await prisma.insuranceCompany.delete({ where: { id } });

    return noContent();
  } catch (error) {
    return serverError(error);
  }
}
