import type { NextRequest } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/api/admin";
import { created, ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";

export const runtime = "nodejs";
const schema = z.object({
  title: z.string().trim().min(3),
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  subtitle: z.string().max(1000).optional(),
  body: z.string().max(50000).optional(),
  replaceTemplate: z.boolean().optional(),
  sections: z.array(z.object({ title: z.string().trim().min(1).max(200), body: z.string().max(10000) })).max(30).optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  seoTitle: z.string().max(200).optional(),
  seoDescription: z.string().max(500).optional()
});
export async function GET(request: NextRequest) {
  const error = requireAdmin(request);
  if (error) return error;
  try { return ok(await prisma.page.findMany({ include: { seo: true }, orderBy: { updatedAt: "desc" } })); }
  catch (error) { return serverError(error); }
}
export async function POST(request: NextRequest) {
  const error = requireAdmin(request);
  if (error) return error;
  try {
    const { body, sections, replaceTemplate, seoTitle, seoDescription, ...page } = schema.parse(await request.json());
    return created(await prisma.page.create({ data: {
      ...page, content: { body: body || "", sections: sections || [], replaceTemplate: replaceTemplate || false },
      seo: seoTitle && seoDescription ? { create: { title: seoTitle, description: seoDescription } } : undefined
    } }));
  } catch (error) { return serverError(error); }
}
