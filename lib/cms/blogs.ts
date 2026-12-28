import { prisma } from "@/lib/db/prisma";
import { databaseConfigured } from "@/lib/db/configured";

export async function publishedBlogs(limit = 100) {
  if (!databaseConfigured()) return [];
  return prisma.blogPost.findMany({
    where: { status: "PUBLISHED" },
    include: { category: true, seo: true },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
    take: limit
  });
}

export async function publishedBlog(slug: string) {
  if (!databaseConfigured()) return null;
  return prisma.blogPost.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: { category: true, seo: true }
  });
}

export function articleParagraphs(content: unknown): string[] {
  if (typeof content === "string") return content.split(/\n\s*\n/).filter(Boolean);
  if (Array.isArray(content)) return content.filter((item): item is string => typeof item === "string");
  return [];
}
