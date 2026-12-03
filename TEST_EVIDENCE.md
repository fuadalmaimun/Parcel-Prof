# ParcelPro — Test Evidence

How the platform was verified, with the real commands and outputs.
Reproduce with: `cd ~/workspace/parcelpro && bash test-api.sh`
(server running on http://localhost:5000, database seeded).

## Environment

- Server: Express 5 + TypeScript, `npm run build` and `npm run type-check` pass.
- Client: React + Vite + TypeScript + Tailwind, `npm run build` and
  `npm run type-check` pass (`dist/` built, all badge/button/card classes
  confirmed present in the built CSS).
- Database: in-memory MongoDB 7.0.24 (binary pre-downloaded to
  `~/.cache/mongodb-binaries`, `MONGOMS_SYSTEM_BINARY` set in
  `server/.env`; fixed port 47017, data in `server/.mongo-data`).
- Seed: 10 branches, 1 admin, 2 operators, 1 customer, 7 sample parcels.

## Final run — 42 passed, 0 failed

```
RESULT: 42 passed, 0 failed
```

| # | Check | Expected | Got |
| --- | --- | --- | --- |
| 1 | Health `GET /api/v1/health` | 200 | 200 |
| 2 | Admin login | 200 | 200 |
| 3 | Customer login | 200 | 200 |
| 4 | Register a new customer | 201 | 201 |
| 5 | 10 branches listed | 10 | 10 |
| 6 | Fee Dhaka→Dhaka 1 kg | ৳60 | ৳60 |
| 7 | Fee Dhaka→Chattogram 2.5 kg | ৳160 | ৳160 |
| 8 | Fee Dhaka→Chattogram 0.5 kg | ৳120 | ৳120 |
| 9 | Book prepaid parcel | 201 | 201 |
| 10 | Book COD parcel | 201 | 201 |
| 11 | Public tracking leaks no PII | none | none |
| 12 | Wrong branch: Ctg operator receive-origin on Dhaka parcel | 403 | 403 |
| 13 | Dhaka operator receive-origin | 200 | 200 |
| 14 | Dhaka operator send to Chattogram | 200 | 200 |
| 15 | Wrong branch: Dhaka operator receive-destination | 403 | 403 |
| 16 | Chattogram operator receive-destination | 200 | 200 |
| 17 | Chattogram operator out-for-delivery | 200 | 200 |
| 18 | Chattogram operator deliver prepaid | 200 | 200 |
| 19 | Delivered parcel cannot fail (terminal) | 400 | 400 |
| 20 | Same-branch COD: receive-origin | 200 | 200 |
| 21 | Same-branch: out-for-delivery skips transit | 200 | 200 |
| 22 | COD deliver with only ৳100 of ৳560 due | 400 | 400 |
| 23 | Fail without a reason | 400 | 400 |
| 24 | Fail with a reason | 200 | 200 |
| 25 | Retry failed parcel | 200 | 200 |
| 26 | COD deliver with full ৳560 collected | 200 | 200 |
| 27 | Customer cancels own booked parcel | 200 | 200 |
| 28 | Customer cancels already-cancelled parcel | 400 | 400 |
| 29 | Customer cannot cancel received parcel | 400 | 400 |
| 30 | Admin cancels received parcel | 200 | 200 |
| 31 | Admin cannot cancel delivered parcel | 400 | 400 |
| 32 | Chattogram operator cannot open Dhaka→Rajshahi parcel | 403 | 403 |
| 33 | Suspended user `/auth/me` with old token | 403 | 403 |
| 34 | Suspended user login attempt | 403 | 403 |
| 35 | SSLCommerz init returns gateway URL | 200 | 200 |
| 36 | simulate-success marks payment paid | 200 | 200 |
| 37 | Init again on already-paid payment (idempotency) | 400 | 400 |
| 38 | Simulate again on paid payment (idempotent no-op) | 200 | 200 |
| 39 | Customer cannot read admin stats | 403 | 403 |
| 40 | No token cannot list parcels | 401 | 401 |
| 41 | Operator cannot create a branch | 403 | 403 |
| 42 | Google login without credentials | 501 | 501 |

Also verified in the run (printed, not numbered): register with
`role: "admin"` in the body still creates a **customer**; COD payment
becomes `paid` after full cash collection; admin stats return totals
(5 users, 10 branches, 10 parcels at that point).

## Key outputs (real)

### Fee calculation

```json
// GET /api/v1/parcels/fee?from=DHK-HQ&to=DHK-HQ&weight=1
{"success":true,"message":"Delivery fee calculated successfully",
 "data":{"from":{"code":"DHK-HQ","district":"Dhaka"},
 "to":{"code":"DHK-HQ","district":"Dhaka"},
 "weight":1,"baseCharge":60,"extraKg":0,"deliveryCharge":60}}

// GET /api/v1/parcels/fee?from=DHK-HQ&to=CTG-01&weight=2.5
{"success":true,"message":"Delivery fee calculated successfully",
 "data":{"weight":2.5,"baseCharge":120,"extraKg":2,"deliveryCharge":160}}
```

### SSLCommerz sandbox init (real gateway URL)

```json
// POST /api/v1/payments/<id>/init
{"success":true,"message":"Payment initiated — redirect the customer to the gateway URL",
 "data":{
   "gatewayUrl":"https://sandbox.sslcommerz.com/EasyCheckOut/testcde744af88c6e2fbf5e3d877dad1fe5ce46",
   "sessionkey":"744AF88C6E2FBF5E3D877DAD1FE5CE46",
   "tranId":"PPMX6EDSSZ59","amount":160}}
```

### Public tracking — PII check

`GET /api/v1/parcels/track/PP-86SC3262` returned only tracking ID,
status, booking/estimated dates, origin/destination area, current
branch and movement history. A grep for the receiver phone, the
customer email and the street address in the response found **nothing**.

### Admin stats (excerpt)

```json
{"users":{"total":5,"byRole":{"admin":1,"operator":2,"customer":2},"byStatus":{"active":5}},
 "branches":{"total":10,"active":10},
 "parcels":{"total":10,"byStatus":{"booked":1,"delivered":3,"in_transit":1,
 "cancelled":2,"failed":1,"out_for_delivery":1,"received_at_destination":1}}}
```

## Bugs found and fixed during verification

1. **Seed and API used different databases.** The seed script started
   its own in-memory MongoDB (random port + random database name), so
   the API saw an empty database. Fixed: the memory server now uses a
   fixed port (47017) and fixed data folder (`./.mongo-data`), and the
   server connects to the database named `parcelpro` explicitly
   (`getUri('parcelpro')` — without a name it picks a random one).
   The seed connects to that same database when the server is running,
   or starts its own otherwise.
2. **POST with no body crashed with 500.** Express leaves `req.body`
   undefined when a POST has no JSON body, and the parcel controller
   destructured it (`const { note } = req.body`). Fixed: a safety-net
   middleware in `app.ts` defaults `req.body` to `{}`, plus defensive
   `?? {}` in the parcel controller. The test suite now asserts every
   expected status code (the first version only printed codes, which
   let the 500s slip through unnoticed).
3. **SSLCommerz init rejected: `'ship_name' is missing`.** The init
   payload lacked the required shipping fields. Fixed: the request now
   sends the real customer details and the receiver's shipping details
   (`ship_name`, `ship_add1`, `ship_city`, `ship_postcode`,
   `ship_country`) plus `cus_postcode`. The sandbox then returned a
   real gateway URL (see above).
4. **MongoDB binary download timed out** (fastdl, 60 s × 3 retries).
   Fixed: the 85 MB binary was downloaded once manually and cached;
   the server uses it via `MONGOMS_SYSTEM_BINARY`.
5. **Tailwind dropped dynamic badge classes.** `StatusBadge` built its
   class with a template string (`badge-${status}`), which Tailwind
   cannot see, so most status colours were missing from the built CSS.
   Fixed: a lookup map with full literal class names in
   `client/src/components/ui.tsx`; all 10 badge classes verified
   present in `dist/assets/*.css`.

## What was NOT tested live

- The real SSLCommerz checkout page (a gateway URL was obtained; no
  card was entered and no real payment completed — sandbox only).
- Google login (no credentials configured; the 501 path was tested).
- The client in a browser (build + type-check pass; the app was not
  clicked through in a live browser — the parent can open
  `npm run dev` on port 5173 to review the UI).
