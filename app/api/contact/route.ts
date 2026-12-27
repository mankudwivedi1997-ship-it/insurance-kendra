import { created, serverError } from "@/lib/api/responses";
import { prisma } from "@/lib/db/prisma";
import { leadSchema } from "@/lib/validators/cms";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const payload = leadSchema.parse(await request.json());
    const lead = await prisma.lead.create({
      data: {
        ...payload,
        email: payload.email || null,
        city: payload.city || null,
        gender: payload.gender || null,
        existingDisease: payload.existingDisease || null,
        selectedPlanId: payload.selectedPlanId || null,
        categoryId: payload.categoryId || null,
        source: payload.source || "contact_form"
      }
    });

    return created(lead);
  } catch (error) {
    return serverError(error);
  }
}
