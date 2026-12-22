# Clutch Kitchen Express API

Run npm ci, copy .env.example to .env.local if absent and run npm run dev. The local API uses 127.0.0.1:3001. Use npm test for isolated tests. Render uses render.yaml and npm start. Set FRONTEND_URL to the exact frontend origin without a trailing slash.

## Catalog

SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY enable the public catalog via Supabase REST. GET /api/products, /api/catering-packages and /api/health support the storefront. The migrations are already applied to the London project. They include illustrative products and packages. Only available products, categories and active packages have anonymous read policies.

## Test payments

Configure DATABASE_URL with a trusted pooled server role and URL-encoded password. Use npm run db:check to check the nine tables. Set SUPABASE_CA_PEM if needed for certificate verification. Never expose server credentials in Vite. Configure PAYSTACK_SECRET_KEY with an sk_test_ key only. Set PAYSTACK_WEBHOOK_SECRET when using Paystack-Signature. Otherwise the handler expects x-paystack-signature. Register the public HTTPS endpoint /api/payments/webhook in test mode. Restart after changes.

POST /api/payments/initialize validates the basket and creates a pending order before redirecting to hosted checkout. Only the signed webhook plus server verification can confirm a test payment. GET /api/orders/:reference returns limited status information. Test with synthetic customer data only. The API does not implement production abuse controls, expired order cleanup, notifications, admin auth or catering writes. Confirm actual checkout, retry and fulfillment behavior before launch.
