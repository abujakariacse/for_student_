# NextGear Equipment Rental Platform

Full-stack equipment rental platform built with **Next.js (App Router)**, **Better Auth**, **Express**, and **MongoDB Atlas**, deployed on **Vercel**.

- **Frontend (`nextgear-frontend`):** Next.js 16 + Better Auth (`@better-auth/mongo-adapter`)
- **Backend (`nextgear-backend`):** Express + MongoDB Node Driver + `jose` JWT verification

---

## Production Deployment Issues & Fixes (Vercel)

After deploying from `localhost` to Vercel, several runtime errors occurred on authenticated and dynamic routes (`/browse-equipments/[id]`, `/customer`, `/admin`). Below is the detailed breakdown of each issue, its root cause, and the implemented fix.

### 1. `MongoServerSelectionError` & `MongoTopologyClosedError: Topology is closed`

#### Error Details
```text
ERROR [Better Auth]: Could not create the MongoDB index "verification_identifier_idx" on verification.identifier (MongoTopologyClosedError). It is not retried until the application restarts.
WARN  [Better Auth]: Could not create the MongoDB index "user_email_uidx" on user.email yet. The next operation tries again. MongoServerSelectionError: Server selection timed out after 30000 ms
  reason: TopologyDescription { type: 'ReplicaSetNoPrimary', ... }

MongoTopologyClosedError: Topology is closed
    at [Symbol.asyncIterator].next (<anonymous>) {
  digest: '1270575085'
}
```

#### Root Cause
1. **Un-awaited connection with Better Auth initialization:** `nextgear-frontend/src/lib/auth.ts` created `MongoClient` and `betterAuth(...)` eagerly at module load without awaiting `client.connect()`. `@better-auth/mongo-adapter` schedules un-awaited background `createIndex` calls on startup. When a request returned early (e.g., via `cookieCache` or redirect) and Vercel froze the serverless instance mid-handshake, the driver closed `Topology` permanently for that warm instance, causing every subsequent query to throw `MongoTopologyClosedError: Topology is closed`.
2. **Hardcoded DNS override in Vercel production:** Multiple server files (`src/proxy.ts`, `src/app/layout.tsx`, `src/app/(dashboard)/layout.tsx`, and dashboard role layouts) called `dns.setServers(['8.8.8.8', '8.8.4.4'])` unconditionally, overriding Vercel's native DNS resolver.
3. **MongoDB Atlas network access & serverless timeouts:** MongoDB Atlas must allow Vercel's dynamic IPs (`0.0.0.0/0` in Network Access) and use bounded serverless timeouts.

#### Solution Implemented
- **`nextgear-frontend/src/lib/auth.ts`:**
  - Replaced the eager `auth` singleton with an async `getAuth()` helper that awaits `client.connect()` **before** constructing `betterAuth(...)`.
  - Configured `MongoClient` with `serverSelectionTimeoutMS: 10000`, `connectTimeoutMS: 10000`, `maxPoolSize: 10`, and `minPoolSize: 0`.
  - Registered `topologyClosed` and `close` listeners (plus an `isTopologyClosed` check) to clear the cache and automatically create a fresh `MongoClient` + `betterAuth` instance if a topology ever closes.
  - Kept `dns.setServers(['8.8.8.8', '8.8.4.4'])` scoped exclusively to `process.env.NODE_ENV === "development"` and removed it from `src/proxy.ts` and all layout files.
- **Updated callers:** Updated `src/app/api/auth/[...all]/route.ts`, `src/proxy.ts`, `src/lib/core/server.ts`, and `src/lib/auth-client.ts` to use `getAuth()` and type-only `Auth`.
- **`nextgear-backend/index.js`:** Added the same `MongoClient` timeout/pool options and rethrew connection failures in `connectToMongoDB()`.

---

### 2. Intermittent `404` Pages & `API request failed with status 500`

#### Error Details
- Navigating to `/browse-equipments/[id]`, `/customer`, or `/admin` intermittently rendered a `404` page.
- After fixing `404` masking, server logs showed:
```text
Error: API request failed with status 500 for https://nextgear-backend-beige.vercel.app/equipments/6b0829725c284e66110ca5d5
Error: API request failed with status 500 for https://nextgear-backend-beige.vercel.app/my-favorites
```

#### Root Cause
1. **Wrong `FRONTEND_URL` in `nextgear-backend` Vercel env vars:** `FRONTEND_URL` in Vercel production/preview was still `http://localhost:3000`. The `verifyToken` middleware in `nextgear-backend/index.js` tried to fetch JWKS from `http://localhost:3000/api/auth/jwks`, failed, and returned HTTP `500`.
2. **`authFetch` masked 500s as 404s:** `nextgear-frontend/src/lib/core/server.ts` called `notFound()` for every `!res.ok` response instead of only `res.status === 404`.
3. **Unhandled error on missing token:** `getJwtToken()` in `nextgear-frontend/src/lib/core/server.ts` did not catch `auth.api.getToken(...)` errors when no session was present.

#### Solution Implemented
- **Vercel Environment Variables (`nextgear-backend`):** Updated `FRONTEND_URL` to `https://nextgear-frontend-nu.vercel.app` (Production and Preview) and redeployed.
- **`nextgear-backend/index.js`:** Cached the remote JWKS client via `getJWKS()`, logged JWT verification errors, and returned `401` (instead of `500`) for `ERR_JWT_*` / `ERR_JWS_*` errors.
- **`nextgear-frontend/src/lib/core/server.ts`:**
  - Restricted `notFound()` in `authFetch` to `res.status === 404`; other non-OK statuses now throw a descriptive `Error`.
  - Wrapped `auth.api.getToken(...)` in `try/catch` inside `getJwtToken()` so unauthenticated calls cleanly redirect to `/unauthorized`.

---

### 3. `SyntaxError: Unexpected end of JSON input` on Equipment Details

#### Error Details
```text
SyntaxError: Unexpected end of JSON input
    at JSON.parse (<anonymous>) { digest: "3365097871" }
```
Triggered when visiting `/browse-equipments/6b0835e15c284e66110ca5da`.

#### Root Cause
1. `GET /users/:id` in `nextgear-backend/index.js` called `res.send(result)`. When `users.findOne(...)` returned `null` (e.g., missing owner document), Express sent an HTTP `200` with an empty response body (`""`), causing `res.json()` in `authFetch` to fail with `SyntaxError: Unexpected end of JSON input`.
2. `nextgear-frontend/src/app/browse-equipments/[id]/page.tsx` assumed `owner` and `owner.image` were always defined when rendering `<Image src={owner.image} ... />`.

#### Solution Implemented
- **`nextgear-backend/index.js`:** Added `ObjectId.isValid(id)` validation to `GET /users/:id` and `GET /equipments/:id`, and switched to `res.json(result ?? null)` / `res.status(404).json(null)` so valid JSON is always returned.
- **`nextgear-frontend/src/lib/core/server.ts`:** Added `parseJsonSafe(res)` (used by both `authFetch` and `authMutate`) to read `res.text()` and return `null` on empty bodies instead of crashing `JSON.parse`.
- **`nextgear-frontend/src/app/browse-equipments/[id]/page.tsx`:** Updated owner rendering to support `owner: UserType | null` and render a fallback user icon when `owner?.image` is missing.

---

## Required Environment Variables (Production Checklist)

### `nextgear-frontend`
- `MONGODB_URL` — MongoDB Atlas connection string
- `BETTER_AUTH_URL` — `https://nextgear-frontend-nu.vercel.app`
- `BETTER_AUTH_SECRET` — Better Auth signing secret
- `NEXT_PUBLIC_API_URL` — `https://nextgear-backend-beige.vercel.app`
- `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` / `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_IMGBB_API_KEY`

### `nextgear-backend`
- `MONGODB_URL` — MongoDB Atlas connection string
- `FRONTEND_URL` — `https://nextgear-frontend-nu.vercel.app`
- `STRIPE_SECRET_KEY`

### MongoDB Atlas
- **Network Access:** Ensure `0.0.0.0/0` is allowed so Vercel serverless functions can connect.

---

## Local Development

```bash
# Backend
cd nextgear-backend
npm install
npm start

# Frontend
cd nextgear-frontend
npm install
npm run dev
```
