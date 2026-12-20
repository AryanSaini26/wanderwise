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
cd api
npm run typecheck
npm test
cd ../web
npm run build
npm run lint
```

The API suite checks two real HTTP endpoint responses on an ephemeral local server. Frontend build and lint checks run separately. The project remains an early prototype without a comprehensive end-to-end test suite.
