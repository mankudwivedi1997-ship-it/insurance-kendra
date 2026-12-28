import { prisma } from "@/lib/db/prisma";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Metadata } from "next";
import { databaseConfigured } from "@/lib/db/configured";

export async function managedMetadata(slug: string, fallback: Metadata): Promise<Metadata> {
  const page = await publishedPage(slug).catch(() => null);
  if (!page?.seo) return fallback;
  return buildMetadata({ title: page.seo.title, description: page.seo.description, path: "/" + slug });
}

export async function publishedPage(slug: string) {
  if (!databaseConfigured()) return null;
  return prisma.page.findFirst({
    where: { slug, status: "PUBLISHED" },
    include: { seo: true, sections: { orderBy: { order: "asc" } }, faqs: { orderBy: { order: "asc" } } }
  });
}
