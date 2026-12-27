import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/content/site";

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

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routeEntries = publicRoutes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8
  })) satisfies MetadataRoute.Sitemap;

  const blogEntries = blogPosts.map((post) => ({
    url: new URL(`/blog/${post.slug}`, siteConfig.url).toString(),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7
  })) satisfies MetadataRoute.Sitemap;

  return [...routeEntries, ...blogEntries];
}
