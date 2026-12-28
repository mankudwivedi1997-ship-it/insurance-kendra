import type { NextRequest } from "next/server";
import { requireAdmin } from "@/lib/api/admin";
import { badRequest, noContent, notFound, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { mediaClient } from "@/lib/cloudinary/client";
type Context = { params: Promise<{ id: string }> };
export const runtime = "nodejs";
export async function PATCH(request: NextRequest, { params }: Context) {
  const error = requireAdmin(request); if (error) return error;
  const cloud = mediaClient(); if (!cloud) return badRequest("Media service unavailable.");
  try {
    const id = (await params).id;
    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) return notFound();
    const file = (await request.formData()).get("file");
    if (!(file instanceof File) || !["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) return badRequest("Choose a JPEG, PNG or WebP image under 5 MB.");
    const result = await cloud.uploader.upload("data:" + file.type + ";base64," + Buffer.from(await file.arrayBuffer()).toString("base64"), { resource_type: "image", folder: "insurance-kendra" });
    const updated = await prisma.media.update({ where: { id }, data: {
      publicId: result.public_id, url: result.url, secureUrl: result.secure_url, fileName: file.name,
      mimeType: file.type, size: file.size, width: result.width, height: result.height
    } });
    return Response.json({ data: updated });
  } catch (e) { return serverError(e); }
}
export async function DELETE(request: NextRequest, { params }: Context) {
  const error = requireAdmin(request); if (error) return error;
  const cloud = mediaClient(); if (!cloud) return badRequest("Media service unavailable.");
  try {
    const id = (await params).id;
    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) return notFound();
    await prisma.media.delete({ where: { id } });
    await cloud.uploader.destroy(media.publicId);
    return noContent();
  } catch (e) { return serverError(e); }
}
