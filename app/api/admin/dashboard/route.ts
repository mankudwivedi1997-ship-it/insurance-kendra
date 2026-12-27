import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const [totalLeads, todayLeads, monthLeads, pages, blogs, plans, recentLeads] = await prisma.$transaction([
      prisma.lead.count(),
      prisma.lead.count({ where: { createdAt: { gte: startOfToday } } }),
      prisma.lead.count({ where: { createdAt: { gte: startOfMonth } } }),
      prisma.page.count(),
      prisma.blogPost.count(),
      prisma.insurancePlan.count(),
      prisma.lead.findMany({ take: 5, orderBy: { createdAt: "desc" }, include: { category: true } })
    ]);

    return ok({
      metrics: {
        totalLeads,
        todayLeads,
        monthLeads,
        pages,
        blogs,
        plans
      },
      recentLeads
    });
  } catch (error) {
    return serverError(error);
  }
}
