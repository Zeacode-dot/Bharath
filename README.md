<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

## Local PostgreSQL setup

The storefront uses a Node/Express API and PostgreSQL. Install/start PostgreSQL, create a login role and database once as a PostgreSQL administrator, then put the connection details in `.env` (copy `.env.example`; replace the sample password).

```sql
CREATE ROLE bmart_app WITH LOGIN PASSWORD 'replace-with-a-long-password';
CREATE DATABASE bmart OWNER bmart_app;
```

Apply the Drizzle schema and seed the two catalogue products (footwear and cycle):

```powershell
npm run db:push
npm run db:seed
npm run dev
```

`GET /api/health` reports whether the API can connect to PostgreSQL. `DATABASE_URL` is supported for local development; Cloud SQL deployments can continue using the `SQL_*` settings.

`npm run dev` runs Express and Vite together on port 3000, so frontend `/api/*` calls use the same server. If you start Vite separately (for example on port 5173), `vite.config.ts` proxies `/api/*` to `VITE_API_PROXY_TARGET`; set that value in `.env` to the Express server URL. The local example currently targets port 3001 because port 3000 was already occupied during setup.

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/59d48730-9fe9-4a2a-b992-c269b9729a4b

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
