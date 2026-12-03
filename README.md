# ParcelPro — Online Courier Platform

A full-stack courier platform for the fictional client **Bangla Express
Courier Ltd.** — parcel booking, live tracking, delivery-fee calculator,
cash on delivery (COD), online payment via SSLCommerz (sandbox), and
customer / operator / admin dashboards.

Built from two tutorials by Nazmus Sakib (Express 5 + TypeScript modular
structure, MongoDB + Mongoose) and the ParcelPro client brief. The backend
is deliberately beginner-friendly: short files, plain-English comments,
and a step-by-step guide in [`server/CODE_GUIDE.md`](server/CODE_GUIDE.md).

```
parcelpro/
├── server/          Express 5 + TypeScript + Mongoose (port 5000)
├── client/          React + Vite + TypeScript + Tailwind CSS (port 5173)
├── test-api.sh      API verification suite (42 checks, all passing)
├── TEST_EVIDENCE.md Test results with real commands and outputs
└── README.md        This file
```

## Quick start

### 1. Server

```bash
cd server
npm install
cp .env.example .env   # then edit if you have Atlas / SSLCommerz / Google keys
npm run dev            # start with tsx (hot reload) on http://localhost:5000
npm run seed           # demo data — run while the server is running
```

### 2. Client

```bash
cd client
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api/v1 (default)
npm run dev            # http://localhost:5173
```

### 3. Try it

- **Track a parcel (no login):** open the site, enter `PP100001`.
- **Fee calculator:** Dhaka → Dhaka, 1 kg = ৳60; Dhaka → Chattogram, 2.5 kg = ৳160.
- **Log in as customer:** `customer@parcelpro.test` / `Customer123!` — book a parcel, pay online (demo simulation) or choose COD.
- **Log in as operator:** `op.dhaka@parcelpro.test` / `Operator123!` — Dhaka branch dashboard, receive / send / deliver parcels.
- **Log in as admin:** `admin@parcelpro.test` / `Admin123!` — totals, branches, users, all parcels, all payments.

## Demo / seed accounts

Created by `npm run seed` (all passwords are demo-only):

| Role | Email | Password | Notes |
| --- | --- | --- | --- |
| Admin | admin@parcelpro.test | Admin123! | Full access |
| Operator | op.dhaka@parcelpro.test | Operator123! | Dhaka HQ branch |
| Operator | op.ctg@parcelpro.test | Operator123! | Chattogram branch |
| Customer | customer@parcelpro.test | Customer123! | Books parcels |

Seed data: **10 branches** (DHK-HQ, CTG-01, SYL-01, RAJ-01, KHU-01,
BAR-01, RNG-01, MYM-01, CUM-01, NAR-01) and **7 sample parcels**
`PP100001`–`PP100007` in statuses booked, received_at_origin,
in_transit, received_at_destination, out_for_delivery, delivered and
failed — including one COD parcel (`PP100004`) and one failed parcel
(`PP100007`).

## Business rules (implemented exactly as briefed)

- **Delivery charge:** Dhaka → Dhaka up to 1 kg ৳60; any other route up
  to 1 kg ৳120; +৳20 per extra kg; partial kg rounds up.
  `GET /api/v1/parcels/fee?from=&to=&weight=`
- **Parcel flow:** booked → received_at_origin → in_transit →
  received_at_destination → out_for_delivery → delivered | failed
  (failed can retry → out_for_delivery). Same-branch parcels skip
  transit. Delivered / cancelled parcels can never change again.
- **COD:** receiver pays `deliveryCharge + productAmount` at delivery;
  delivery is refused unless at least that much cash is recorded.
- **Cancellation:** customers may cancel only while `booked`; after that
  only an admin may cancel, and never a delivered/cancelled parcel.
- **Branch scoping:** an operator belongs to exactly one branch and sees
  only that branch's parcels — enforced server-side on every query and
  action (wrong branch → 403).
- **Suspended users** are blocked immediately: the user status is read
  from the database on every authenticated request, not just from the JWT.
- **Public tracking** (`GET /api/v1/parcels/track/:trackingId`) returns
  only tracking ID, status, dates, branch areas, current branch and
  movement history — never phone, email, street address, staff identity
  or payment details.
- **Payments:** SSLCommerz sandbox init + success / fail / cancel / IPN
  with gateway validation; `tranId` is unique so a paid payment can
  never be charged twice; failed/unfinished payments can be retried with
  a fresh payment. A demo-only `simulate-success` endpoint exists for
  testing (gated by `ALLOW_PAYMENT_SIMULATION` + non-production).
- **Registration is customers only** — sending `role: "admin"` in the
  register body is ignored. Operators/admins are created by an admin.
- **Google login** is implemented but needs real credentials
  (`GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`); without them it
  answers `501` with instructions.

## Environment variables

### Server (`server/.env.example`)

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | no (5000) | Port the API listens on |
| `NODE_ENV` | no (development) | `production` disables payment simulation |
| `DATABASE_URL` | no | MongoDB Atlas URI. **When absent**, an in-memory MongoDB starts (fixed port 47017, data in `./.mongo-data`) so the app runs with zero setup — demo only, set a real URI for anything persistent |
| `JWT_SECRET` | yes | Secret used to sign login tokens |
| `JWT_EXPIRES_IN` | no (7d) | Token lifetime |
| `SSLCZ_STORE_ID` / `SSLCZ_STORE_PASSWD` | no | SSLCommerz sandbox store credentials |
| `SSLCZ_SANDBOX` | no (true) | `true` = sandbox, `false` = live gateway |
| `APP_BASE_URL` | no | Base URL used for payment callback URLs |
| `ALLOW_PAYMENT_SIMULATION` | no (false) | Demo-only instant-pay shortcut |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | no | Enable Google login (else 501) |
| `MONGOMS_SYSTEM_BINARY` | no | Path to a pre-downloaded `mongod` (avoids the slow fastdl download on cold start) |

### Client (`client/.env.example`)

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | API base URL, default `http://localhost:5000/api/v1` |

## API list

Base: `/api/v1` — every reply is `{ success, message, data }`.

| Method & path | Auth | What it does |
| --- | --- | --- |
| `GET /health` | — | Health check |
| `POST /auth/register` | — | Register (customers only) |
| `POST /auth/login` | — | Login → JWT |
| `POST /auth/google` | — | Google login (501 without credentials) |
| `POST /auth/forgot-password` | — | Request a reset token |
| `POST /auth/reset-password` | — | Reset with token + new password |
| `GET /auth/me` | any | Current user (fresh from DB) |
| `PATCH /users/me` | any | Update own name/phone/photo |
| `GET /users` | admin | Search/filter users |
| `POST /users/operators` | admin | Create operator/admin |
| `PATCH /users/:id/status` | admin | Suspend / activate / deactivate |
| `PATCH /users/:id/branch` | admin | Assign operator to a branch |
| `GET /branches` | — | List active branches (search `?q=`) |
| `POST /branches` | admin | Create a branch |
| `PATCH /branches/:id` | admin | Update / activate / deactivate |
| `DELETE /branches/:id` | admin | Delete (blocked if parcels reference it) |
| `GET /parcels/fee` | — | Fee calculator `?from=&to=&weight=` |
| `GET /parcels/track/:trackingId` | — | Public tracking (no PII) |
| `POST /parcels` | customer | Book a parcel (+ creates payment) |
| `GET /parcels` | any | List (scoped by role; `?view=` for operators) |
| `GET /parcels/operator/stats` | operator | Branch dashboard counts |
| `GET /parcels/:id` | any | One parcel (scoped) |
| `POST /parcels/:id/receive-origin` | operator | booked → received_at_origin |
| `POST /parcels/:id/send` | operator | → in_transit |
| `POST /parcels/:id/receive-destination` | operator | → received_at_destination |
| `POST /parcels/:id/out-for-delivery` | operator | → out_for_delivery |
| `POST /parcels/:id/deliver` | operator | → delivered (COD cash check) |
| `POST /parcels/:id/fail` | operator | → failed (reason required) |
| `POST /parcels/:id/retry` | operator | failed → out_for_delivery |
| `PATCH /parcels/:id/cancel` | customer/admin | Cancel (rules apply) |
| `POST /payments/:id/init` | customer | Start SSLCommerz payment → gateway URL |
| `POST /payments/callback/success` | — | Gateway success (validated) |
| `POST /payments/callback/fail` | — | Gateway failure |
| `POST /payments/callback/cancel` | — | Gateway cancellation |
| `POST /payments/callback/ipn` | — | Instant payment notification |
| `POST /payments/:id/simulate-success` | customer | Demo-only instant pay |
| `POST /payments/:id/retry` | customer | New payment for failed/cancelled |
| `GET /payments/my` | customer | Own payment history |
| `GET /payments` | admin | All payments |
| `GET /payments/:id` | owner/admin | One payment |
| `GET /admin/stats` | admin | Dashboard totals |

## SSLCommerz sandbox test credentials

Use the sandbox store credentials from `.env.example` (the public
test store `testbox` / `qwerty` documented in the SSLCommerz docs).
Test cards (sandbox only): Visa `4111111111111111`, Mastercard
`5555555555554444`, any future expiry, any CVV — the sandbox never
charges real money. In the demo, the **"Simulate payment (demo)"**
button marks a payment paid without the gateway.

## Deploy notes

- **Server → Vercel:** `server/api/index.ts` exports the Express app
  (no `listen`) for serverless. Set the env vars in the Vercel project
  settings; `DATABASE_URL` must be a real Atlas URI (the in-memory
  fallback does not persist on serverless). `vercel.json` is included.
  Local/Render use `src/server.ts` (`npm run build && npm start`).
- **Client → Vercel:** build with `npm run build` (`dist/`), set
  `VITE_API_URL` to the deployed API URL.
- **Do not deploy yet** — the parent will deploy; this repo has not been
  pushed or deployed anywhere.

## Verification

```bash
npm run type-check   # both server and client: tsc --noEmit
npm run build        # both: tsc / vite build
bash test-api.sh     # 42 API checks against a seeded local server
```

Full evidence (commands + real outputs) is in
[`TEST_EVIDENCE.md`](TEST_EVIDENCE.md). Latest run: **42 passed, 0 failed**.

## What is NOT done / known limits

- Google login is code-complete but **not enabled** — Fuad must add his
  own `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (never commit them).
- Password recovery sends no real email in the demo (the reset token is
  returned in development only); wire an email service for production.
- The in-memory MongoDB fallback is demo-only: data lives in
  `server/.mongo-data` and is lost if that folder is deleted.
- Not deployed (parent will deploy to Vercel).
