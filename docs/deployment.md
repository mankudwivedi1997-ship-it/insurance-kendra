# Deployment Instructions

This file will contain production deployment steps for Vercel or a Node hosting platform after implementation.

## Environment Variables

Copy `.env.example` to `.env` locally and configure:

- `DATABASE_URL`
- `DIRECT_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `ADMIN_API_KEY`

## PostgreSQL Setup

Create a PostgreSQL database named `insurance_kendra`, then set:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/insurance_kendra?schema=public"
```

For managed databases with pooling, use the pooled URL as `DATABASE_URL` and the non-pooled direct connection as `DIRECT_URL`.

## Prisma Commands

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

## Database Health Check

After deployment, verify the connection:

```bash
curl https://your-domain.com/api/health/db
```

Expected response:

```json
{
  "status": "ok",
  "database": {
    "ok": true,
    "latencyMs": 10
  }
}
```

## Build And Start

```bash
npm run build
npm run start
```
