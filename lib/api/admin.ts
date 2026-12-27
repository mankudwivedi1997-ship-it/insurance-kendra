import type { NextRequest } from "next/server";
import { unauthorized } from "@/lib/api/responses";

export function requireAdmin(request: NextRequest) {
  const configuredKey = process.env.ADMIN_API_KEY;

  if (!configuredKey) {
    return null;
  }

  const providedKey = request.headers.get("x-admin-api-key");

  if (providedKey === configuredKey) {
    return null;
  }

  return unauthorized("Admin API key is required");
}
