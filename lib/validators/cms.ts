import { z } from "zod";

export const publishStatusSchema = z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT");

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  q: z.string().trim().optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).optional()
});

export const leadSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  mobile: z.string().trim().min(7, "Mobile number is required").max(20),
  email: z.string().trim().email().optional().or(z.literal("")),
  city: z.string().trim().optional(),
  age: z.coerce.number().int().min(0).max(120).optional(),
  gender: z.string().trim().optional(),
  familyMembers: z.coerce.number().int().min(1).max(20).optional(),
  sumInsured: z.coerce.number().int().min(0).optional(),
  existingDisease: z.string().trim().optional(),
  budget: z.coerce.number().int().min(0).optional(),
  insuranceType: z.string().trim().optional(),
  selectedPlanId: z.string().trim().optional(),
  message: z.string().trim().max(2000).optional(),
  categoryId: z.string().trim().optional(),
  source: z.string().trim().optional()
});

export const leadManagementSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "FOLLOW_UP", "CONVERTED", "CLOSED"]).optional(),
  followUpAt: z.string().datetime().nullable().optional(),
  staffNotes: z.string().trim().max(5000).nullable().optional()
});

export const blogPostSchema = z.object({
  title: z.string().trim().min(3),
  slug: z.string().trim().min(3),
  excerpt: z.string().trim().min(10),
  content: z.unknown(),
  status: publishStatusSchema,
  coverImageId: z.string().trim().optional().nullable(),
  categoryId: z.string().trim().min(1),
  authorId: z.string().trim().optional().nullable(),
  publishedAt: z.string().datetime().optional().nullable(),
  seo: z
    .object({
      title: z.string().trim().min(3),
      description: z.string().trim().min(10),
      canonicalUrl: z.string().trim().url().optional().nullable(),
      ogTitle: z.string().trim().optional().nullable(),
      ogDescription: z.string().trim().optional().nullable(),
      ogImageId: z.string().trim().optional().nullable(),
      twitterTitle: z.string().trim().optional().nullable(),
      twitterDescription: z.string().trim().optional().nullable(),
      schemaJson: z.unknown().optional().nullable()
    })
    .optional()
});

const premiumBandSchema = z.object({
  ageBand: z.string().regex(/^\d+-\d+$/).optional(),
  ageMin: z.number().int().min(0).max(120).optional(),
  ageMax: z.number().int().min(0).max(120).optional(),
  sumInsured: z.number().int().positive(),
  premium: z.number().int().positive()
}).superRefine((band, ctx) => {
  const [min, max] = band.ageBand ? band.ageBand.split("-").map(Number) : [band.ageMin, band.ageMax];
  if (min === undefined || max === undefined || min < 0 || max > 120 || min > max) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Enter a valid age range." });
  }
});

export const insurancePlanSchema = z.object({
  name: z.string().trim().min(3),
  slug: z.string().trim().min(3),
  summary: z.string().trim().min(10),
  description: z.string().trim().optional().nullable(),
  premiumNote: z.string().trim().optional().nullable(),
  features: z.unknown().optional().nullable(),
  benefits: z.unknown().optional().nullable(),
  exclusions: z.unknown().optional().nullable(),
  insuranceType: z.string().trim().optional().nullable(),
  sumInsured: z.coerce.number().int().min(0).optional().nullable(),
  minPremium: z.coerce.number().int().min(0).optional().nullable(),
  maxPremium: z.coerce.number().int().min(0).optional().nullable(),
  waitingPeriod: z.string().trim().optional().nullable(),
  copay: z.string().trim().optional().nullable(),
  roomRent: z.string().trim().optional().nullable(),
  bonus: z.string().trim().optional().nullable(),
  networkHospitalNote: z.string().trim().optional().nullable(),
  premiumBands: z.array(premiumBandSchema).optional().nullable(),
  recommended: z.coerce.boolean().optional(),
  status: publishStatusSchema,
  categoryId: z.string().trim().min(1),
  companyId: z.string().trim().optional().nullable()
});

export const insuranceCompanySchema = z.object({
  name: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  summary: z.string().trim().optional().nullable(),
  websiteUrl: z.string().trim().url().optional().nullable().or(z.literal("")),
  logoId: z.string().trim().optional().nullable(),
  status: publishStatusSchema,
  categoryId: z.string().trim().optional().nullable()
});

export const insuranceCategorySchema = z.object({
  name: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  summary: z.string().trim().min(5),
  description: z.string().trim().optional().nullable(),
  icon: z.string().trim().optional().nullable(),
  status: publishStatusSchema
});

export const blogCategorySchema = z.object({
  name: z.string().trim().min(2),
  slug: z.string().trim().min(2)
});
