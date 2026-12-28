import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { publishedBlogs } from "@/lib/cms/blogs";
import { prisma } from "@/lib/db/prisma";
import { databaseConfigured } from "@/lib/db/configured";

export const dynamic = "force-dynamic";

const publicRoutes = [
  "",
  "/about",
  "/health-insurance",
  "/term-life-insurance",
  "/motor-insurance",
  "/travel-insurance",
  "/compare-plans",
  "/claim-assistance",
  "/blog",
  "/contact",
  "/privacy-policy",
  "/terms-conditions",
  "/disclaimer"
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const routeEntries = publicRoutes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8
  })) satisfies MetadataRoute.Sitemap;

  const posts = await publishedBlogs(5000).catch(() => []);
  const pages = databaseConfigured() ? await prisma.page.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true } }).catch(() => []) : [];
  const customEntries = pages.filter(page => !publicRoutes.includes("/" + page.slug)).map(page => ({
    url: new URL("/pages/" + page.slug, siteConfig.url).toString(),
    lastModified: page.updatedAt,
    changeFrequency: "monthly" as const
  }));
  const blogEntries = posts.map((post) => ({
    url: new URL(`/blog/${post.slug}`, siteConfig.url).toString(),
    lastModified: post.updatedAt,
    changeFrequency: "monthly",
    priority: 0.7
  })) satisfies MetadataRoute.Sitemap;

  return [...routeEntries, ...customEntries, ...blogEntries];
}
