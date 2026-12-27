import type { Prisma } from "@prisma/client";
import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { getPagination } from "@/lib/api/query";
import { created, ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { insurancePlanSchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { q, status, skip, take, page, limit } = getPagination(request.url);
    const category = new URL(request.url).searchParams.get("category");
    const where: Prisma.InsurancePlanWhereInput = {
      ...(status ? { status } : {}),
      ...(category ? { category: { slug: category } } : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q, mode: "insensitive" } },
              { summary: { contains: q, mode: "insensitive" } },
              { category: { name: { contains: q, mode: "insensitive" } } },
              { company: { name: { contains: q, mode: "insensitive" } } }
            ]
          }
        : {})
    };

    const [items, total] = await prisma.$transaction([
      prisma.insurancePlan.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: { category: true, company: { include: { logo: true } } }
      }),
      prisma.insurancePlan.count({ where })
    ]);

    return ok({ items, pagination: { page, limit, total } });
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(request: NextRequest) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const payload = insurancePlanSchema.parse(await request.json());
    const plan = await prisma.insurancePlan.create({
      data: {
        ...payload,
        features: payload.features as Prisma.InputJsonValue,
        benefits: payload.benefits as Prisma.InputJsonValue,
        exclusions: payload.exclusions as Prisma.InputJsonValue,
        premiumBands: payload.premiumBands as Prisma.InputJsonValue
      },
      include: { category: true, company: { include: { logo: true } } }
    });

    return created(plan);
  } catch (error) {
    return serverError(error);
  }
}
