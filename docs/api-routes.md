# API Routes

Admin routes accept an optional `x-admin-api-key` header. If `ADMIN_API_KEY` is empty, admin routes are open for local development.

## Leads

- `POST /api/contact` creates a public website lead.
- `GET /api/admin/leads` lists leads with pagination, search, metrics, and recent leads.
- `POST /api/admin/leads` creates a lead from admin.
- `GET /api/admin/leads/:id` reads one lead.
- `PATCH /api/admin/leads/:id` updates one lead.
- `DELETE /api/admin/leads/:id` deletes one lead.

## Blogs

- `GET /api/blogs` lists published blog posts.
- `GET /api/blogs/:slug` reads one published blog post.
- `GET /api/admin/blogs` lists all blog posts with search, status filter, and pagination.
- `POST /api/admin/blogs` creates a blog post and optional SEO metadata.
- `GET /api/admin/blogs/:id` reads one blog post.
- `PATCH /api/admin/blogs/:id` updates one blog post and upserts SEO metadata.
- `DELETE /api/admin/blogs/:id` deletes one blog post.

## Plans

- `GET /api/plans` lists published plans with search, category filter, company filter, and pagination.
- `GET /api/plans/:slug` reads one published plan.
- `GET /api/admin/plans` lists all plans with search, status filter, category filter, and pagination.
- `POST /api/admin/plans` creates a plan.
- `GET /api/admin/plans/:id` reads one plan.
- `PATCH /api/admin/plans/:id` updates one plan.
- `DELETE /api/admin/plans/:id` deletes one plan.

## Admin

- `GET /api/admin/dashboard` returns lead totals, page/blog/plan totals, and recent leads.
