import type { NextRequest } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/api/admin";
import { ok, noContent, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";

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
type Context = { params: Promise<{ id: string }> };
export async function PATCH(request: NextRequest, { params }: Context) {
  const error = requireAdmin(request);
  if (error) return error;
  try {
    const { body, sections, replaceTemplate, seoTitle, seoDescription, ...page } = schema.parse(await request.json());
    const seo = { title: seoTitle || page.title, description: seoDescription || page.subtitle || page.title };
    return ok(await prisma.page.update({ where: { id: (await params).id }, data: {
      ...page, content: { body: body || "", sections: sections || [], replaceTemplate: replaceTemplate || false }, seo: { upsert: { create: seo, update: seo } }
    } }));
  } catch (error) { return serverError(error); }
}
export async function DELETE(request: NextRequest, { params }: Context) {
  const error = requireAdmin(request);
  if (error) return error;
  try { await prisma.page.delete({ where: { id: (await params).id } }); return noContent(); }
  catch (error) { return serverError(error); }
}
