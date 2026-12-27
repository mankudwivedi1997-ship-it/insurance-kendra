import type { NextRequest } from "next/server";
import { notFound, ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { slug } = await context.params;
    const plan = await prisma.insurancePlan.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: { category: true, company: { include: { logo: true } } }
    });

    if (!plan) return notFound("Plan not found");

    return ok(plan);
  } catch (error) {
    return serverError(error);
  }
}
