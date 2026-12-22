# Clutch Kitchen backend

Separate Node.js API for the Clutch Kitchen storefront. Each api/ file exports a Vercel handler. The local server exposes the same GET routes on 127.0.0.1:3001.

## Local development

Use Node 22.9 or newer. Run npm ci. Copy .env.example to .env.local if the latter is absent. Set DATABASE_URL to the Supabase transaction pooler URI with a URL-encoded password. Keep credentials server-side. TLS certificate verification is enabled. If a project CA is required, set SUPABASE_CA_PEM to the trusted certificate with escaped newlines.

- npm test runs HTTP route checks with a mocked database.
- npm run db:check checks connectivity and the nine expected public tables without changing data.
- npm run dev starts the local API. Restart after configuration changes.

## Database

The initial migration in supabase/migrations uses the project schema and enables row level security with no direct browser access. Inspect existing tables before applying to a new project. Use a trusted backend database role with access to the required tables. No demo orders, admin accounts or credentials are seeded.

GET /api/health checks access to products. GET /api/products lists available products and categories. Both return 503 if the database is unavailable.

Frontend preview data remains separate. Authentication, order writes, payment confirmation and catering writes are pending.
