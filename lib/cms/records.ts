import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { recordRoutes } from "@/lib/api/record-route";
const status = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]);
export const records = {
  faqs: recordRoutes(prisma.faq, z.object({ question: z.string().min(3), answer: z.string().min(3), order: z.number().int(), pageId: z.string().nullable().optional() })),
  testimonials: recordRoutes(prisma.testimonial, z.object({ name: z.string().min(2), message: z.string().min(3), designation: z.string().nullable().optional(), rating: z.number().int().min(1).max(5).nullable().optional(), status }))
};
