# ParcelPro Server — Code Guide (for beginners)

This guide explains how the backend is put together, in simple words.
It follows the two tutorials by Nazmus Sakib:

1. **"How to Set Up an Express.js Backend with TypeScript"** — the folder
   structure, `AppError`, `catchAsync`, `sendResponse`, the global error
   handler, and the central route registry.
2. **"How to Connect MongoDB with Mongoose in Express.js and TypeScript"**
   — `env.ts` with `getEnv`, `connectDB` with connection events, connect
   before listen, and Mongoose models.

If you read the tutorials, you will recognise every file here.

---

## The big idea: one request, four stops

Every API request travels the same path:

```
Browser / curl
      │  POST /api/v1/parcels
      ▼
  1. ROUTE  (src/modules/parcels.route.ts)
      │  "This URL belongs to this handler, and you must be logged in
      │   as this role to use it."
      ▼
  2. CONTROLLER  (src/modules/parcels/parcel.controller.ts)
      │  "Read the input, check the obvious things, call the service,
      │   send the reply." A controller never talks to the database.
      ▼
  3. SERVICE  (src/modules/parcels/parcel.service.ts)
      │  The real work: the business rules. "Is this move allowed? Is
      │   this operator from the right branch? Is the COD cash enough?"
      ▼
  4. MODEL  (src/modules/parcels/parcel.model.ts)
         The database. Mongoose turns the data into a MongoDB document
         and back. The model also describes the shape of the data.
```

The reply travels back the same way: model → service → controller →
`sendResponse` → JSON to the browser.

**Why four stops?** So each file has one job and stays short. When a rule
changes (for example the delivery charge), you change it in exactly one
place — the service — and every route that uses it gets the new rule.

---

## The folders

```
server/
├── api/index.ts            Vercel entry point (exports the app, no listen)
├── src/
│   ├── app.ts              Creates the Express app, mounts all routes
│   ├── server.ts           Connects to MongoDB, then starts listening
│   ├── seed.ts             Demo data: 10 branches, users, sample parcels
│   ├── config/
│   │   ├── env.ts          Reads .env variables (getEnv helper)
│   │   └── db.ts           connectDB — MongoDB connection (+ in-memory fallback)
│   ├── errors/
│   │   └── AppError.ts     Error class that carries an HTTP status code
│   ├── utils/
│   │   ├── catchAsync.ts   Wraps async handlers so errors reach the error handler
│   │   └── sendResponse.ts One helper so every success reply looks the same
│   ├── middlewares/
│   │   ├── auth.ts         protect (JWT + fresh user from DB) + allowRoles
│   │   └── globalErrorHandler.ts  Turns any error into clean JSON
│   ├── routes/
│   │   └── index.ts        Central route registry — every module listed once
│   └── modules/            One folder per feature (auth, users, branches,
│       ├── auth/           parcels, payments, admin). Each module has:
│       ├── users/              *.route.ts      (the URLs)
│       ├── branches/           *.controller.ts (input → service → reply)
│       ├── parcels/            *.service.ts    (the business rules)
│       ├── payments/           *.model.ts      (the Mongoose schema)
│       └── admin/              *.interface.ts  (the TypeScript types)
```

### One module, four files — an example

Take **parcels**:

| File | Job | Example |
| --- | --- | --- |
| `parcel.route.ts` | Which URL → which handler, who may call it | `POST /parcels/:id/deliver` needs an operator |
| `parcel.controller.ts` | Read input, call the service, send reply | Reads `codCollected` from the body |
| `parcel.service.ts` | The rules | "COD needs charge + product collected first" |
| `parcel.model.ts` | The database shape | `trackingId` is unique, `statusHistory` is an array |
| `parcel.interface.ts` | The TypeScript types | `ParcelStatus = 'booked' \| 'in_transit' \| …` |
| `parcel.fee.ts` | One pure rule, kept separate | The ৳60 / ৳120 / +৳20 fee math |

---

## The small helpers (learn these first — everything uses them)

### `catchAsync` — no try/catch in controllers

```ts
export const getFee: RequestHandler = catchAsync(async (req, res) => {
  // ... if something throws here, catchAsync sends it to the error handler
});
```

Without it, every controller would need its own `try { } catch { next(err) }`.
With it, a controller is just the happy path.

### `sendResponse` — every reply looks the same

```ts
sendResponse(res, { statusCode: 200, success: true, message: '...', data: fee });
```

The browser always gets `{ success, message, data }`. The frontend
(`client/src/api/client.ts`) relies on exactly this shape.

### `AppError` — errors with a status code

```ts
throw new AppError(403, 'This payment does not belong to you');
throw new AppError(404, 'Parcel not found');
```

Throw it anywhere (service, controller, middleware) and the global error
handler turns it into the right HTTP response. No `res.status(...).json(...)`
scattered through the code.

### `protect` + `allowRoles` — the two guards

```ts
router.post('/parcels/:id/deliver', protect, allowRoles('operator'), deliverParcel);
```

- `protect` reads the `Authorization: Bearer <token>` header, checks the
  JWT, then loads the **fresh user from the database**. That last part
  matters: if an admin suspends a user, the very next request is blocked,
  even though the token itself is still valid.
- `allowRoles('operator')` then checks `user.role`. A customer who guesses
  an operator URL still gets `403`.

---

## The parcel rules (the heart of the app)

Statuses, in order:

```
booked → received_at_origin → in_transit → received_at_destination
       → out_for_delivery → delivered
                          ↘ failed → (retry) → out_for_delivery
```

- **Same-branch parcels skip transit**: `booked → received_at_origin →
  out_for_delivery` (origin and destination are the same branch).
- **Terminal statuses** (`delivered`, `cancelled`) can never change again.
- **Operators are branch-scoped**: an operator only sees parcels where
  their branch is the origin or the destination, and every action checks
  the operator's branch. See `scopeFilter` and `assertParcelAccess` in
  `parcel.service.ts`.
- **COD**: delivery is refused unless the collected cash is at least
  `deliveryCharge + productAmount`. The collected amount is stored on the
  parcel and the cash payment is marked `paid`.
- **Cancel**: a customer may cancel only while the parcel is still
  `booked`. After that, only an admin may cancel (and never a delivered
  or already-cancelled parcel).
- **Public tracking** (`GET /parcels/track/:trackingId`) returns only
  safe fields — tracking ID, status, dates, branch areas, history.
  Never phone numbers, addresses, staff names or payment details.

## The fee rule

In `parcel.fee.ts` (`calculateDeliveryCharge`):

- Dhaka → Dhaka, up to 1 kg: **৳60**
- Any other route, up to 1 kg: **৳120**
- Plus **৳20 per extra kg**, partial kg rounds up
  (2.5 kg outside Dhaka = ৳120 + 2 × ৳20 = **৳160**)

## Payments (SSLCommerz sandbox)

- `initPayment` sends the real customer + receiver details to the
  gateway. The sandbox rejects the request if a required field (like
  `ship_name`) is missing — the error message tells you which one.
- `tranId` is unique in the database, so an already-paid payment can
  never be charged twice (init refuses a `paid` payment).
- The `success` / `fail` / `cancel` / `IPN` callbacks are validated
  against the gateway's validation API before anything is marked paid.
- `simulate-success` is a **demo-only shortcut** (enabled by
  `ALLOW_PAYMENT_SIMULATION=true` and never in production) so the flow
  can be tested without a real card.
- A `failed` or `cancelled` payment can be **retried**, which creates a
  fresh pending payment with a new `tranId`.

## Auth notes

- Passwords are hashed with **bcrypt** in a `pre('save')` hook on the
  User model — plain passwords are never stored.
- **Public registration is customers only.** The service forces
  `role: 'customer'`; sending `role: 'admin'` in the request body is
  ignored. Operators and admins are created by an admin only.
- **Google login** is implemented but needs real credentials:
  set `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` in `.env`. Without
  them the endpoint answers `501` and explains what is missing.
- JWTs are signed with `JWT_SECRET` and expire after `JWT_EXPIRES_IN`
  (default `7d`).

## Running it

```bash
cd server
npm install
cp .env.example .env        # fill in DATABASE_URL for Atlas, or leave it
npm run dev                 # start with tsx (hot reload)
npm run seed                # demo data (run while the server is running)
npm run type-check          # tsc --noEmit
npm run build               # tsc → dist/
```

Without `DATABASE_URL` the server starts an **in-memory MongoDB** on a
fixed port (47017) with data in `./.mongo-data`, so the seed script and
the API share the same database. That is for local demo only — set a
real `DATABASE_URL` (MongoDB Atlas) for anything persistent.

## How to read a new feature

1. Find its route in `src/routes/index.ts`.
2. Read the route file — it shows the URL, the guards, and the handler name.
3. Read the controller — it shows what input is expected.
4. Read the service — that is where the rules live.
5. Read the model — that is what is stored.
