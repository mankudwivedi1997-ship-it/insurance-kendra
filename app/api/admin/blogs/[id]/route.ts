import type { Prisma } from "@prisma/client";
import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { noContent, notFound, ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { blogPostSchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const post = await prisma.blogPost.findUnique({
      where: { id },
      include: { category: true, coverImage: true, seo: true }
    });

    if (!post) return notFound("Blog post not found");

    return ok(post);
  } catch (error) {
    return serverError(error);
  }
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    const payload = blogPostSchema.partial().parse(await request.json());
    const { seo, publishedAt, ...post } = payload;
    const updated = await prisma.blogPost.update({
      where: { id },
      data: {
        ...post,
        content: post.content === undefined ? undefined : (post.content as Prisma.InputJsonValue),
        publishedAt: publishedAt ? new Date(publishedAt) : publishedAt === null ? null : undefined,
        seo: seo
          ? {
              upsert: {
                create: {
                  title: seo.title,
                  description: seo.description,
                  canonicalUrl: seo.canonicalUrl,
                  ogTitle: seo.ogTitle,
                  ogDescription: seo.ogDescription,
                  ogImageId: seo.ogImageId,
                  twitterTitle: seo.twitterTitle,
                  twitterDescription: seo.twitterDescription,
                  schemaJson: seo.schemaJson as Prisma.InputJsonValue
                },
                update: {
                  title: seo.title,
                  description: seo.description,
                  canonicalUrl: seo.canonicalUrl,
                  ogTitle: seo.ogTitle,
                  ogDescription: seo.ogDescription,
                  ogImageId: seo.ogImageId,
                  twitterTitle: seo.twitterTitle,
                  twitterDescription: seo.twitterDescription,
                  schemaJson: seo.schemaJson as Prisma.InputJsonValue
                }
              }
            }
          : undefined
      },
      include: { category: true, coverImage: true, seo: true }
    });

    return ok(updated);
  } catch (error) {
    return serverError(error);
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const authError = requireAdmin(request);
  if (authError) return authError;

  try {
    const { id } = await context.params;
    await prisma.blogPost.delete({ where: { id } });

    return noContent();
  } catch (error) {
    return serverError(error);
  }
}
