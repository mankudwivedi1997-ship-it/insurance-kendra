import type { Prisma } from "@prisma/client";
import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { getPagination } from "@/lib/api/query";
import { created, ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { insuranceCategorySchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { q, status, skip, take, page, limit } = getPagination(request.url);
    const where: Prisma.InsuranceCategoryWhereInput = {
      ...(status ? { status } : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q, mode: "insensitive" } },
              { summary: { contains: q, mode: "insensitive" } }
            ]
          }
        : {})
    };

    const [items, total] = await prisma.$transaction([
      prisma.insuranceCategory.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: { _count: { select: { companies: true, plans: true, leads: true } } }
      }),
      prisma.insuranceCategory.count({ where })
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
    const payload = insuranceCategorySchema.parse(await request.json());
    const category = await prisma.insuranceCategory.create({
      data: payload,
      include: { _count: { select: { companies: true, plans: true, leads: true } } }
    });

    return created(category);
  } catch (error) {
    return serverError(error);
  }
}
