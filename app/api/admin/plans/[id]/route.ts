import type { Prisma } from "@prisma/client";
import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { noContent, notFound, ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { insurancePlanSchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const plan = await prisma.insurancePlan.findUnique({
      where: { id },
      include: { category: true, company: { include: { logo: true } } }
    });

    if (!plan) return notFound("Plan not found");

    return ok(plan);
  } catch (error) {
    return serverError(error);
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const payload = insurancePlanSchema.partial().parse(await request.json());
    const plan = await prisma.insurancePlan.update({
      where: { id },
      data: {
        ...payload,
        features: payload.features === undefined ? undefined : (payload.features as Prisma.InputJsonValue),
        benefits: payload.benefits === undefined ? undefined : (payload.benefits as Prisma.InputJsonValue),
        exclusions: payload.exclusions === undefined ? undefined : (payload.exclusions as Prisma.InputJsonValue),
        premiumBands: payload.premiumBands === undefined ? undefined : (payload.premiumBands as Prisma.InputJsonValue)
      },
      include: { category: true, company: { include: { logo: true } } }
    });

    return ok(plan);
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    await prisma.insurancePlan.delete({ where: { id } });

    return noContent();
  } catch (error) {
    return serverError(error);
  }
}
