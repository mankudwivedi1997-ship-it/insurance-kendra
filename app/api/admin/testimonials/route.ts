export const runtime = "nodejs";

import { placeholderGet } from "@/lib/api/placeholder";

export function GET() {
  return placeholderGet("admin-testimonials");
}
