import type { Prisma } from "@prisma/client";
import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { NextResponse } from "next/server";
import { created, ok, serverError } from "@/lib/api/responses";
import { getPagination } from "@/lib/api/query";
import { prisma } from "@/lib/db/prisma";
import { leadSchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const searchParams = new URL(request.url).searchParams;
    const exportFormat = searchParams.get("export");
    const { q, skip, take, page, limit } = getPagination(request.url);
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const where: Prisma.LeadWhereInput = q
      ? {
          OR: [
            { name: { contains: q, mode: "insensitive" } },
            { mobile: { contains: q, mode: "insensitive" } },
            { email: { contains: q, mode: "insensitive" } },
            { insuranceType: { contains: q, mode: "insensitive" } }
          ]
        }
      : {};

    if (exportFormat === "csv") {
      const leads = await prisma.lead.findMany({
        where,
        orderBy: { createdAt: "desc" },
        include: { category: true }
      });
      const headers = [
        "Name",
        "Mobile",
        "Email",
        "City",
        "Age",
        "Gender",
        "Family Members",
        "Sum Insured",
        "Existing Disease",
        "Budget",
        "Insurance Type",
        "Selected Plan ID",
        "Source",
        "Created At"
      ];
      const escapeCsv = (value: unknown) => `"${String(value ?? "").replaceAll('"', '""')}"`;
      const rows = leads.map((lead) =>
        [
          lead.name,
          lead.mobile,
          lead.email,
          lead.city,
          lead.age,
          lead.gender,
          lead.familyMembers,
          lead.sumInsured,
          lead.existingDisease,
          lead.budget,
          lead.insuranceType,
          lead.selectedPlanId,
          lead.source,
          lead.createdAt.toISOString()
        ].map(escapeCsv).join(",")
      );

      return new NextResponse([headers.join(","), ...rows].join("\n"), {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": "attachment; filename=insurance-kendra-leads.csv"
        }
      });
    }

    const [items, total, today, month, recent] = await prisma.$transaction([
      prisma.lead.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
        include: { category: true }
      }),
      prisma.lead.count({ where }),
      prisma.lead.count({ where: { createdAt: { gte: startOfToday } } }),
      prisma.lead.count({ where: { createdAt: { gte: startOfMonth } } }),
      prisma.lead.findMany({ take: 5, orderBy: { createdAt: "desc" }, include: { category: true } })
    ]);

    return ok({
      items,
      pagination: { page, limit, total },
      metrics: {
        total,
        today,
        month,
        recentCount: recent.length,
        recent
      }
    });
  } catch (error) {
    return serverError(error);
  }
}

export async function POST(request: NextRequest) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const payload = leadSchema.parse(await request.json());
    const lead = await prisma.lead.create({
      data: {
        ...payload,
        email: payload.email || null,
        city: payload.city || null,
        gender: payload.gender || null,
        existingDisease: payload.existingDisease || null,
        selectedPlanId: payload.selectedPlanId || null,
        categoryId: payload.categoryId || null,
        source: payload.source || "admin"
      }
    });

    return created(lead);
  } catch (error) {
    return serverError(error);
  }
}
