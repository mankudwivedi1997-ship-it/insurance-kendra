import type { NextRequest } from "next/server";
import { records } from "@/lib/cms/records";
type Context = { params: Promise<{ id: string }> };
export async function PATCH(request: NextRequest, { params }: Context) { return records.faqs.update(request, (await params).id); }
export async function DELETE(request: NextRequest, { params }: Context) { return records.faqs.remove(request, (await params).id); }
