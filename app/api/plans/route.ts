import type { Prisma } from "@prisma/client";
import type { NextRequest } from "next/server";
import { getPagination } from "@/lib/api/query";
import { ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const { q, skip, take, page, limit } = getPagination(request.url);
    const searchParams = new URL(request.url).searchParams;
    const category = searchParams.get("category");
    const company = searchParams.get("company");
    const insuranceType = searchParams.get("insuranceType");
    const sumInsured = Number(searchParams.get("sumInsured") || 0);
    const budget = Number(searchParams.get("budget") || 0);
    const waitingPeriod = searchParams.get("waitingPeriod");
    const andFilters: Prisma.InsurancePlanWhereInput[] = [];

    if (sumInsured) {
      andFilters.push({ OR: [{ sumInsured: null }, { sumInsured: { gte: sumInsured } }] });
    }

    if (budget) {
      andFilters.push({ OR: [{ minPremium: null }, { minPremium: { lte: budget } }] });
    }

    if (q) {
      andFilters.push({
        OR: [
          { name: { contains: q, mode: "insensitive" } },
          { summary: { contains: q, mode: "insensitive" } },
          { category: { name: { contains: q, mode: "insensitive" } } },
          { company: { name: { contains: q, mode: "insensitive" } } }
        ]
      });
    }

    const where: Prisma.InsurancePlanWhereInput = {
      status: "PUBLISHED",
      ...(category ? { category: { slug: category } } : {}),
      ...(company ? { company: { slug: company } } : {}),
      ...(insuranceType ? { insuranceType } : {}),
      ...(waitingPeriod ? { waitingPeriod: { contains: waitingPeriod, mode: "insensitive" } } : {}),
      ...(andFilters.length ? { AND: andFilters } : {})
    };

    const [items, total] = await prisma.$transaction([
      prisma.insurancePlan.findMany({
        where,
        skip,
        take,
        orderBy: [{ recommended: "desc" }, { minPremium: "asc" }, { createdAt: "desc" }],
        include: { category: true, company: { include: { logo: true } } }
      }),
      prisma.insurancePlan.count({ where })
    ]);

    return ok({ items, pagination: { page, limit, total } });
  } catch (error) {
    return serverError(error);
  }
}
