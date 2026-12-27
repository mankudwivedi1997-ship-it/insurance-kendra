# Database Schema And Connection

Insurance Kendra uses MySQL or MariaDB with Prisma ORM.

## Main Models

- `User`, `Account`, `Session`, `VerificationToken`: admin authentication.
- `Page`, `PageSection`, `SeoMeta`: CMS-driven public pages and SEO metadata.
- `InsuranceCategory`, `InsuranceCompany`, `InsurancePlan`: insurance products and comparison data.
- `BlogCategory`, `BlogPost`: SEO blog module.
- `Faq`, `Testimonial`: reusable CMS content.
- `Lead`: contact form and inquiry management.
- `Media`: Cloudinary-backed media library records.
- `WebsiteSetting`: footer, contact details, scripts, disclaimer, and global settings.

## Local Setup

1. Install MySQL or MariaDB.
2. Create a database named `insurance_kendra`.
3. Copy `.env.example` to `.env`.
4. Set `DATABASE_URL`.
5. Run:

```bash
npm run prisma:generate
npm run prisma:migrate
```

## Connection Files

- Prisma schema: `prisma/schema.prisma`
- Prisma client singleton: `lib/db/prisma.ts`
- Database health helper: `lib/db/health.ts`
- Health endpoint: `GET /api/health/db`

## Migration Naming

Use descriptive migration names:

```bash
npx prisma migrate dev --name init_insurance_kendra_cms
```
