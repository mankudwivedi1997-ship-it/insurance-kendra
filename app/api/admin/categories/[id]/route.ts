import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { ok, noContent, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { blogCategorySchema } from "@/lib/validators/cms";
type Context = { params: Promise<{ id: string }> };
export async function PATCH(request: NextRequest, { params }: Context) {
  const error = requireAdmin(request); if (error) return error;
  try { return ok(await prisma.blogCategory.update({ where: { id: (await params).id }, data: blogCategorySchema.parse(await request.json()) })); }
  catch (e) { return serverError(e); }
}
export async function DELETE(request: NextRequest, { params }: Context) {
  const error = requireAdmin(request); if (error) return error;
  try {
    const id = (await params).id;
    if (await prisma.blogPost.count({ where: { categoryId: id } })) return Response.json({ error: "Category has articles." }, { status: 409 });
    await prisma.blogCategory.delete({ where: { id } }); return noContent();
  } catch (e) { return serverError(e); }
}
