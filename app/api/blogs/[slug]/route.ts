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
    const post = await prisma.blogPost.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: { category: true, coverImage: true, seo: true, author: { select: { id: true, name: true, email: true } } }
    });

    if (!post) return notFound("Blog post not found");

    return ok(post);
  } catch (error) {
    return serverError(error);
  }
}
