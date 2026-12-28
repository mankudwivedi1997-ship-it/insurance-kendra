import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { ok, created, badRequest, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { mediaClient } from "@/lib/cloudinary/client";
export const runtime = "nodejs";
export async function GET(request: NextRequest) {
  const error = requireAdmin(request); if (error) return error;
  try { return ok(await prisma.media.findMany({ orderBy: { createdAt: "desc" }, take: 100 })); }
  catch (e) { return serverError(e); }
}
export async function POST(request: NextRequest) {
  const error = requireAdmin(request); if (error) return error;
  const cloud = mediaClient();
  if (!cloud) return badRequest("Cloudinary is not configured.");
  try {
    const file = (await request.formData()).get("file");
    if (!(file instanceof File) || !["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) return badRequest("Choose a JPEG, PNG or WebP image under 5 MB.");
    const result = await cloud.uploader.upload("data:" + file.type + ";base64," + Buffer.from(await file.arrayBuffer()).toString("base64"), { resource_type: "image", folder: "insurance-kendra" });
    return created(await prisma.media.create({ data: { publicId: result.public_id, url: result.url, secureUrl: result.secure_url, fileName: file.name, mimeType: file.type, size: file.size, width: result.width, height: result.height } }));
  } catch (e) { return serverError(e); }
}
