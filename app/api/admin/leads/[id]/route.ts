import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { noContent, notFound, ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { leadManagementSchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const lead = await prisma.lead.findUnique({ where: { id }, include: { category: true } });

    if (!lead) return notFound("Lead not found");

    return ok(lead);
  } catch (error) {
    return serverError(error);
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const payload = leadManagementSchema.parse(await request.json());
    const lead = await prisma.lead.update({
      where: { id },
      data: {
        ...payload,
        followUpAt: payload.followUpAt === undefined ? undefined : payload.followUpAt ? new Date(payload.followUpAt) : null
      }
    });

    return ok(lead);
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    await prisma.lead.delete({ where: { id } });

    return noContent();
  } catch (error) {
    return serverError(error);
  }
}
