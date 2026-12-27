import type { Prisma } from "@prisma/client";
import type { NextRequest } from "next/server";
import { getPagination } from "@/lib/api/query";
import { ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  try {
    const { q, skip, take, page, limit } = getPagination(request.url);
    const where: Prisma.BlogPostWhereInput = {
      status: "PUBLISHED",
      ...(q
        ? {
            OR: [
              { title: { contains: q, mode: "insensitive" } },
              { excerpt: { contains: q, mode: "insensitive" } },
              { category: { name: { contains: q, mode: "insensitive" } } }
            ]
          }
        : {})
    };

    const [items, total] = await prisma.$transaction([
      prisma.blogPost.findMany({
        where,
        skip,
        take,
        orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
        include: { category: true, coverImage: true, seo: true }
      }),
      prisma.blogPost.count({ where })
    ]);

    return ok({ items, pagination: { page, limit, total } });
  } catch (error) {
    return serverError(error);
  }
}
