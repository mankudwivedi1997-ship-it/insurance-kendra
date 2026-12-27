# Deployment Instructions

This file will contain production deployment steps for Vercel or a Node hosting platform after implementation.

## Environment Variables

Copy `.env.example` to `.env` locally and configure:

- `DATABASE_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `ADMIN_API_KEY`

## MySQL Setup

Create a MySQL database and database user in Hostinger hPanel, then set:

```bash
DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/DATABASE"
```

Use the host, database name and user provided by Hostinger. URL-encode special characters in the password. Run `npx prisma migrate deploy` against the new database before starting the app.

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
