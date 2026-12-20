# WanderWise — travel-planning prototype

An early React/TypeScript and Express experiment. The current implementation demonstrates frontend-to-backend connectivity and provides health and version endpoints. It does not yet implement itinerary planning, persistence, authentication, or a production deployment.

## Run locally

Use Node.js 24 and npm. Open two terminals from the repository root.

```bash
cd api
npm ci
npm run dev
```

```bash
cd web
npm ci
npm run dev
```

Open http://localhost:5173 and select **Check API**. Vite proxies the health request to the API at port 3000, avoiding browser cross-origin errors. The API also exposes `/api/version`.

## Verification

```bash
curl http://localhost:5173/health
curl http://localhost:5173/api/version
cd web
npm run build
npm run lint
```

These commands were checked locally against the development servers; the project is an early prototype without a comprehensive automated test suite.
