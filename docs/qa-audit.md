# Insurance Kendra QA audit

## Scope and health

Branch: qa-audit. Source reviewed at c279a65. No production deployment or application code changed. Overall: public page rendering builds successfully; core business workflows are not ready for production acceptance. Cybersecurity testing is outside this review.

## Executed checks

Production build passed, including Next.js type checking. Local HTTP checks returned 200 for home, about, health, term, motor, travel, claims, contact, blog, comparison, login, robots and sitemap. Unknown blog returned 404. Admin URL returned 200 after redirect to login; this does not establish successful login. Database health returned 503: DATABASE_URL was absent in the QA environment. No live database or customer data was used.

The standalone lint command failed to load the local SWC binary on its first invocation. Build lint/type stage passed. Browser interactions, mobile layout, login/logout, database writes, uploads and persistence were not verified.

## Findings

| Severity | Location | Observation and reproduction | Recommended correction |
|---|---|---|---|
| High | components/site/contact-form.tsx:5 | Open Contact and submit: form has no handler or named fields; no API call wired. | Connect validated form to contact endpoint and show pending, success and failure states. |
| High | components/site/policy-comparison-module.tsx:40,123,141 | Open comparison with unavailable or empty plans API: fabricated sample premiums remain visible as real plans. | Start empty; display explicit unavailable or empty state; keep demos separate. |
| High | components/admin/module-page.tsx:13; app/admin/leads/page.tsx:11 | Admin CMS and leads display static rows; toolbar buttons have no handlers. | Connect screens to real CRUD APIs, including lead detail and updates. |
| High | app/api/admin/pages/route.ts:1; app/api/upload/route.ts:1 | Pages and upload endpoints return not_implemented. | Implement CMS persistence and authenticated upload workflow. |
| High | app/(site)/blog/[slug]/page.tsx:34 | Published blog API content does not drive article page; static slugs and boilerplate body. | Render published database content and SEO with proper not-found handling. |
| Medium | prisma/seed/index.ts:1 | Seed script has no implementation. | Add idempotent seed for approved content only. |
| Medium | app/sitemap.ts:24 | Sitemap uses hardcoded routes and blog list with current timestamps. | Use published records and actual modification dates. |
| Medium | config/site.ts:1 | Canonical domain is fixed in source. | Configure the production domain consistently for metadata and sitemap. |
| Medium | components/auth/login-form.tsx:88 | Login page displays a default local credential. | Remove displayed credentials from production UI. |

## Additional incomplete features

Admin blog, category, FAQ, testimonial, media, SEO and settings screens use the generic static module. Several APIs return not_implemented. Lead and plan CRUD endpoints exist, but end-to-end persistence remains unverified. Premium band entry exists; age-band pricing calculation has not been established by the observed comparison flow.

## Roadmap

1. Connect a disposable MySQL database, deploy migrations and validate persistence.
2. Remove public sample pricing and finish contact submission and real lead management.
3. Connect CMS publishing to public pages, blogs and sitemap.
4. Finish upload integration and admin management screens.
5. Run browser tests across mobile, tablet and desktop; measure Core Web Vitals and accessibility.
6. Review insurance wording and obtain approved insurer data before publishing quotations or testimonials.

## Acceptance gaps

No browser visual review or Core Web Vitals measurement was completed. No successful database connection, admin login/logout, CMS edit, lead creation/update/delete or image upload was demonstrated. HTTP 200 alone does not establish functional success. No live deployment was modified.
