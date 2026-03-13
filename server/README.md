# SSM – Backend (Server)

Node.js + Express 5 REST API for the SSM platform.

## Setup

```bash
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, etc.
npm install
npm run dev
```

## Available Scripts

| Script        | Description                         |
|---------------|-------------------------------------|
| `npm run dev` | Start server with nodemon (port 5000) |

## API Routes

| Prefix              | Description              |
|---------------------|--------------------------|
| `GET /`             | Health check             |
| `POST /api/auth/...`| Authentication (rate-limited) |
| `GET/POST /api/jobs/...` | Job listings        |
| `GET/POST /api/applications/...` | Applications |
| `GET /api/admin/...`| Admin statistics         |

## Environment Variables

| Variable         | Description                            |
|------------------|----------------------------------------|
| `PORT`           | Server port (default: 5000)            |
| `MONGO_URI`      | MongoDB connection string              |
| `JWT_SECRET`     | Secret for signing JWT tokens          |
| `CLIENT_URL`     | Allowed CORS origin (frontend URL)     |
| `ADMIN_NAME`     | Seed admin display name                |
| `ADMIN_EMAIL`    | Seed admin email                       |
| `ADMIN_PASSWORD` | Seed admin password                    |

See `.env.example` for a template.

## Seeding Admin

```bash
node scripts/seedAdmin.js
```
