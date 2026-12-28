import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { created, ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { blogCategorySchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const error = requireAdmin(request);
  if (error) return error;
  try {
    return ok(await prisma.blogCategory.findMany({ orderBy: { name: "asc" } }));
  } catch (error) { return serverError(error); }
}

export async function POST(request: NextRequest) {
  const error = requireAdmin(request);
  if (error) return error;
  try {
    return created(await prisma.blogCategory.create({ data: blogCategorySchema.parse(await request.json()) }));
  } catch (error) { return serverError(error); }
}
