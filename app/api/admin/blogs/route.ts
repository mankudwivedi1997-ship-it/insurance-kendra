import type { Prisma } from "@prisma/client";
import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { created, ok, serverError } from "@/lib/api/responses";
import { getPagination } from "@/lib/api/query";
import { prisma } from "@/lib/db/prisma";
import { blogPostSchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { q, status, skip, take, page, limit } = getPagination(request.url);
    const where: Prisma.BlogPostWhereInput = {
      ...(status ? { status } : {}),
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
        orderBy: { createdAt: "desc" },
        include: { category: true, coverImage: true, seo: true }
      }),
      prisma.blogPost.count({ where })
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
    const payload = blogPostSchema.parse(await request.json());
    const { seo, publishedAt, ...post } = payload;
    const blogPost = await prisma.blogPost.create({
      data: {
        ...post,
        content: post.content as Prisma.InputJsonValue,
        publishedAt: publishedAt ? new Date(publishedAt) : post.status === "PUBLISHED" ? new Date() : null,
        seo: seo
          ? {
              create: {
                ...seo,
                schemaJson: seo.schemaJson as Prisma.InputJsonValue
              }
            }
          : undefined
      },
      include: { category: true, coverImage: true, seo: true }
    });

    return created(blogPost);
  } catch (error) {
    return serverError(error);
  }
}
