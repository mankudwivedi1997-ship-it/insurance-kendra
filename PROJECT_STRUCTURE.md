# Insurance Kendra Project Structure

```txt
app/
  (site)/                    Public website routes
  (auth)/login/              Admin authentication route
  admin/                     CMS dashboard pages
  api/                       Route handlers for auth, CMS, leads, upload
components/
  admin/                     Dashboard shell, tables, forms, editors
  forms/                     Lead, contact, auth, CMS forms
  layout/                    Header, footer, navigation shells
  seo/                       Breadcrumbs, schema, metadata helpers
  site/                      Public CMS-driven sections
  ui/                        Shared buttons, inputs, cards, alerts
config/                      Navigation, constants, site defaults
content/                     Seed content drafts only, imported into database
docs/                        Deployment and implementation notes
lib/
  auth/                      NextAuth configuration and guards
  cloudinary/                Upload/delete/replace helpers
  cms/                       CMS data access and rendering helpers
  db/                        Prisma client
  seo/                       Sitemap, robots, Open Graph, schema helpers
  validators/                Zod schemas
prisma/
  schema.prisma              Database schema
  seed/                      Initial CMS content and admin user seed
public/
  images/                    Static fallback assets
  uploads/                   Local development upload placeholder
scripts/                     Maintenance and deployment scripts
types/                       Shared TypeScript types
```

## CMS Ownership

All public page content should be read from database records: page titles, subtitles, sections, cards, buttons, images, FAQs, testimonials, footer content, contact details, blogs, and SEO fields.

## Admin Modules

- Dashboard: lead counts, recent leads, CMS health
- Pages: page builder and section editor
- Insurance Categories: health, term, motor, travel, claim assistance
- Insurance Companies: insurer directory and logos
- Blogs: category-based SEO blog CMS
- FAQs: reusable and page-specific FAQs
- Testimonials: customer proof content
- Leads: contact and inquiry management
- Media Library: Cloudinary-backed asset management
- SEO Settings: global and per-page metadata
- Website Settings: footer, contact details, scripts, disclaimer

## Backend API Reference

See [docs/api-routes.md](./docs/api-routes.md) for the leads, blogs, plans, and admin dashboard API endpoints.

## Database Reference

See [docs/database.md](./docs/database.md) for PostgreSQL setup, schema ownership, Prisma commands, and the health check route.
