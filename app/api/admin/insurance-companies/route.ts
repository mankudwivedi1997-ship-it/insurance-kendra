import type { Prisma } from "@prisma/client";
import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { getPagination } from "@/lib/api/query";
import { created, ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { insuranceCompanySchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { q, status, skip, take, page, limit } = getPagination(request.url);
    const where: Prisma.InsuranceCompanyWhereInput = {
      ...(status ? { status } : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q, mode: "insensitive" } },
              { summary: { contains: q, mode: "insensitive" } },
              { category: { name: { contains: q, mode: "insensitive" } } }
            ]
          }
        : {})
    };

    const [items, total] = await prisma.$transaction([
      prisma.insuranceCompany.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: { category: true, logo: true, _count: { select: { plans: true } } }
      }),
      prisma.insuranceCompany.count({ where })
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
    const payload = insuranceCompanySchema.parse(await request.json());
    const company = await prisma.insuranceCompany.create({
      data: {
        ...payload,
        websiteUrl: payload.websiteUrl || null,
        logoId: payload.logoId || null,
        categoryId: payload.categoryId || null
      },
      include: { category: true, logo: true, _count: { select: { plans: true } } }
    });

    return created(company);
  } catch (error) {
    return serverError(error);
  }
}
