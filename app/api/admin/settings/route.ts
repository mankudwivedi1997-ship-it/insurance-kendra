import type { NextRequest } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/api/admin";
import { ok, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
export const runtime = "nodejs";
export async function GET(request: NextRequest) {
  const error = requireAdmin(request); if (error) return error;
  try { return ok(await prisma.websiteSetting.findMany({ orderBy: { key: "asc" } })); }
  catch (e) { return serverError(e); }
}
export async function POST(request: NextRequest) {
  const error = requireAdmin(request); if (error) return error;
  try {
    const { key, value } = z.object({ key: z.string().min(2).max(100), value: z.string().max(5000) }).parse(await request.json());
    return ok(await prisma.websiteSetting.upsert({ where: { key }, create: { key, value }, update: { value } }));
  } catch (e) { return serverError(e); }
}
