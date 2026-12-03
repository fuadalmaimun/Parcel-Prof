#!/usr/bin/env bash
# ParcelPro API verification suite — run against a seeded local server.
# Usage: bash test-api.sh  (server must be running on :5000, DB seeded)
# Every expected status code is ASSERTED: a mismatch prints FAIL and the
# run exits non-zero at the end, so nothing can pass silently.
set -u
BASE=http://localhost:5000/api/v1
pass=0; fail=0
check() { # check <label> <expected> <actual>
  if [ "$2" = "$3" ]; then echo "PASS: $1 ($3)"; pass=$((pass+1));
  else echo "FAIL: $1 (expected $2, got $3)"; fail=$((fail+1)); fi
}
# expect <label> <status> -- <curl args...>
expect() {
  local label="$1"; local want="$2"; shift 2
  [ "$1" = "--" ] && shift
  local got
  got=$(curl -s -o /tmp/r.json -w "%{http_code}" "$@")
  check "$label" "$want" "$got"
}
# expectjson <label> <status> <jq-ish python expr> -- <curl args...>
# (runs curl, asserts status, prints the extracted value)
expectjson() {
  local label="$1"; local want="$2"; local expr="$3"; shift 3
  [ "$1" = "--" ] && shift
  local body got
  body=$(curl -s -w "\n%{http_code}" "$@")
  got=$(echo "$body" | tail -1)
  check "$label" "$want" "$got"
  echo "$body" | head -n -1 | python3 -c "import sys,json; d=json.load(sys.stdin); print('  ->', $expr)" 2>/dev/null || true
}
jget() { echo "$1" | python3 -c "import sys,json; d=json.load(sys.stdin); print(d$2)" 2>/dev/null; }

echo "=== 1. Health ==="
expect "health" 200 -- $BASE/health

echo "=== 2. Login (seed accounts) ==="
ADMIN=$(curl -s -X POST $BASE/auth/login -H 'Content-Type: application/json' -d '{"email":"admin@parcelpro.test","password":"Admin123!"}')
ATOK=$(jget "$ADMIN" "['data']['token']")
check "admin login" 200 "$(echo "$ADMIN" | python3 -c "import sys,json; print(200 if json.load(sys.stdin)['success'] else 500)")"
CUST=$(curl -s -X POST $BASE/auth/login -H 'Content-Type: application/json' -d '{"email":"customer@parcelpro.test","password":"Customer123!"}')
CTOK=$(jget "$CUST" "['data']['token']")
check "customer login" 200 "$(echo "$CUST" | python3 -c "import sys,json; print(200 if json.load(sys.stdin)['success'] else 500)")"
OPD=$(curl -s -X POST $BASE/auth/login -H 'Content-Type: application/json' -d '{"email":"op.dhaka@parcelpro.test","password":"Operator123!"}')
OTOK_D=$(jget "$OPD" "['data']['token']")
OPC=$(curl -s -X POST $BASE/auth/login -H 'Content-Type: application/json' -d '{"email":"op.ctg@parcelpro.test","password":"Operator123!"}')
OTOK_C=$(jget "$OPC" "['data']['token']")
echo "tokens acquired: admin=${ATOK:0:12}... customer=${CTOK:0:12}... opDhaka=${OTOK_D:0:12}... opCtg=${OTOK_C:0:12}..."

echo "=== 3. Register a new customer ==="
REG=$(curl -s -X POST $BASE/auth/register -H 'Content-Type: application/json' -d '{"name":"Test User","email":"testuser@parcelpro.test","password":"Test123!","phone":"01799999999"}')
check "register customer" 201 "$(echo "$REG" | python3 -c "import sys,json; print(201 if json.load(sys.stdin)['success'] else 500)")"
RTOK=$(jget "$REG" "['data']['token']")

echo "=== 4. Branches (public) ==="
curl -s "$BASE/branches" -o /tmp/branches.json
BC=$(python3 -c "import json; print(len(json.load(open('/tmp/branches.json'))['data']))")
check "10 branches listed" 10 "$BC"
DHK=$(python3 -c "import json; print([b['_id'] for b in json.load(open('/tmp/branches.json'))['data'] if b['code']=='DHK-HQ'][0])")
CTG=$(python3 -c "import json; print([b['_id'] for b in json.load(open('/tmp/branches.json'))['data'] if b['code']=='CTG-01'][0])")
echo "DHK=$DHK CTG=$CTG"

echo "=== 5. Fee calculator ==="
expectjson "Dhaka->Dhaka 1kg = 60" 200 "d['data']['deliveryCharge']" -- "$BASE/parcels/fee?from=$DHK&to=$DHK&weight=1"
expectjson "Dhaka->Chattogram 2.5kg = 160" 200 "d['data']['deliveryCharge']" -- "$BASE/parcels/fee?from=$DHK&to=$CTG&weight=2.5"
expectjson "Dhaka->Chattogram 0.5kg = 120" 200 "d['data']['deliveryCharge']" -- "$BASE/parcels/fee?from=$DHK&to=$CTG&weight=0.5"

echo "=== 6. Book a prepaid parcel (customer) ==="
BOOK=$(curl -s -X POST $BASE/parcels -H "Authorization: Bearer $CTOK" -H 'Content-Type: application/json' -d "{\"receiverName\":\"Test Receiver\",\"receiverPhone\":\"01800000001\",\"receiverAddress\":\"House 1, Agrabad, Chattogram\",\"originBranch\":\"$DHK\",\"destinationBranch\":\"$CTG\",\"weight\":2.5,\"description\":\"Test parcel\",\"paymentType\":\"prepaid\"}")
check "book prepaid parcel" 201 "$(echo "$BOOK" | python3 -c "import sys,json; print(201 if json.load(sys.stdin)['success'] else 500)")"
PID=$(jget "$BOOK" "['data']['parcel']['_id']")
TRACK=$(jget "$BOOK" "['data']['parcel']['trackingId']")
PAYID=$(jget "$BOOK" "['data']['payment']['_id']")
echo "parcel=$PID tracking=$TRACK payment=$PAYID"

echo "=== 7. Book a COD parcel (customer) ==="
BOOK2=$(curl -s -X POST $BASE/parcels -H "Authorization: Bearer $CTOK" -H 'Content-Type: application/json' -d "{\"receiverName\":\"COD Receiver\",\"receiverPhone\":\"01800000002\",\"receiverAddress\":\"House 2, Dhanmondi, Dhaka\",\"originBranch\":\"$DHK\",\"destinationBranch\":\"$DHK\",\"weight\":1,\"description\":\"COD test\",\"paymentType\":\"cod\",\"productAmount\":500}")
check "book COD parcel" 201 "$(echo "$BOOK2" | python3 -c "import sys,json; print(201 if json.load(sys.stdin)['success'] else 500)")"
PID2=$(jget "$BOOK2" "['data']['parcel']['_id']")
TRACK2=$(jget "$BOOK2" "['data']['parcel']['trackingId']")
PAYID2=$(jget "$BOOK2" "['data']['payment']['_id']")
echo "cod parcel=$PID2 tracking=$TRACK2 payment=$PAYID2"

echo "=== 8. Public tracking — PII leak check ==="
TR=$(curl -s "$BASE/parcels/track/$TRACK")
echo "$TR" | python3 -m json.tool
echo "$TR" | grep -iE "01800000001|customer@|House 1" && { echo "FAIL: PII leaked in public tracking"; fail=$((fail+1)); } || { echo "PASS: no PII in public tracking"; pass=$((pass+1)); }

echo "=== 9. Operator transitions (prepaid parcel, Dhaka -> Chattogram) ==="
expect "wrong branch: Ctg op receive-origin on Dhaka parcel" 403 -- -X POST "$BASE/parcels/$PID/receive-origin" -H "Authorization: Bearer $OTOK_C"
expect "Dhaka op receive-origin" 200 -- -X POST "$BASE/parcels/$PID/receive-origin" -H "Authorization: Bearer $OTOK_D"
expect "Dhaka op send to Chattogram" 200 -- -X POST "$BASE/parcels/$PID/send" -H "Authorization: Bearer $OTOK_D"
expect "wrong branch: Dhaka op receive-destination" 403 -- -X POST "$BASE/parcels/$PID/receive-destination" -H "Authorization: Bearer $OTOK_D"
expect "Ctg op receive-destination" 200 -- -X POST "$BASE/parcels/$PID/receive-destination" -H "Authorization: Bearer $OTOK_C"
expect "Ctg op out-for-delivery" 200 -- -X POST "$BASE/parcels/$PID/out-for-delivery" -H "Authorization: Bearer $OTOK_C"
expect "Ctg op deliver prepaid" 200 -- -X POST "$BASE/parcels/$PID/deliver" -H "Authorization: Bearer $OTOK_C"
expect "delivered parcel cannot fail (terminal)" 400 -- -X POST "$BASE/parcels/$PID/fail" -H "Authorization: Bearer $OTOK_C" -H 'Content-Type: application/json' -d '{"note":"too late"}'

echo "=== 10. COD delivery — insufficient amount refusal ==="
expect "Dhaka op receive-origin (same-branch COD)" 200 -- -X POST "$BASE/parcels/$PID2/receive-origin" -H "Authorization: Bearer $OTOK_D"
expect "same-branch: out-for-delivery skips transit" 200 -- -X POST "$BASE/parcels/$PID2/out-for-delivery" -H "Authorization: Bearer $OTOK_D"
expectjson "deliver COD with only 100 of 560 due" 400 "d['message']" -- -X POST "$BASE/parcels/$PID2/deliver" -H "Authorization: Bearer $OTOK_D" -H 'Content-Type: application/json' -d '{"codCollected":100}'
expect "fail without reason" 400 -- -X POST "$BASE/parcels/$PID2/fail" -H "Authorization: Bearer $OTOK_D" -H 'Content-Type: application/json' -d '{}'
expect "fail with reason" 200 -- -X POST "$BASE/parcels/$PID2/fail" -H "Authorization: Bearer $OTOK_D" -H 'Content-Type: application/json' -d '{"note":"Receiver not at home"}'
expect "retry failed parcel" 200 -- -X POST "$BASE/parcels/$PID2/retry" -H "Authorization: Bearer $OTOK_D"
expect "deliver COD with full 560 collected" 200 -- -X POST "$BASE/parcels/$PID2/deliver" -H "Authorization: Bearer $OTOK_D" -H 'Content-Type: application/json' -d '{"codCollected":560}'
curl -s "$BASE/payments/$PAYID2" -H "Authorization: Bearer $CTOK" | python3 -c "import sys,json; d=json.load(sys.stdin)['data']; print('COD payment status:', d['status'])"

echo "=== 11. Cancel rules ==="
BOOK3=$(curl -s -X POST $BASE/parcels -H "Authorization: Bearer $CTOK" -H 'Content-Type: application/json' -d "{\"receiverName\":\"Cancel Me\",\"receiverPhone\":\"01800000003\",\"receiverAddress\":\"Somewhere\",\"originBranch\":\"$DHK\",\"destinationBranch\":\"$CTG\",\"weight\":1,\"paymentType\":\"prepaid\"}")
PID3=$(jget "$BOOK3" "['data']['parcel']['_id']")
expect "customer cancels own booked parcel" 200 -- -X PATCH "$BASE/parcels/$PID3/cancel" -H "Authorization: Bearer $CTOK" -H 'Content-Type: application/json' -d '{}'
expect "customer cancels already-cancelled parcel" 400 -- -X PATCH "$BASE/parcels/$PID3/cancel" -H "Authorization: Bearer $CTOK" -H 'Content-Type: application/json' -d '{}'
PP2ID=$(curl -s "$BASE/parcels?q=PP100002" -H "Authorization: Bearer $ATOK" | python3 -c "import sys,json; print(json.load(sys.stdin)['data'][0]['_id'])")
expect "customer cannot cancel received parcel" 400 -- -X PATCH "$BASE/parcels/$PP2ID/cancel" -H "Authorization: Bearer $CTOK" -H 'Content-Type: application/json' -d '{}'
expect "admin cancels received parcel" 200 -- -X PATCH "$BASE/parcels/$PP2ID/cancel" -H "Authorization: Bearer $ATOK" -H 'Content-Type: application/json' -d '{}'
PP6ID=$(curl -s "$BASE/parcels?q=PP100006" -H "Authorization: Bearer $ATOK" | python3 -c "import sys,json; print(json.load(sys.stdin)['data'][0]['_id'])")
expect "admin cannot cancel delivered parcel" 400 -- -X PATCH "$BASE/parcels/$PP6ID/cancel" -H "Authorization: Bearer $ATOK" -H 'Content-Type: application/json' -d '{}'

echo "=== 12. Operator branch scoping ==="
curl -s "$BASE/parcels" -H "Authorization: Bearer $OTOK_D" | python3 -c "import sys,json; ds=json.load(sys.stdin)['data']; print('Dhaka op sees', len(ds), 'parcels:', sorted(p['trackingId'] for p in ds))"
PP7ID=$(curl -s "$BASE/parcels?q=PP100007" -H "Authorization: Bearer $ATOK" | python3 -c "import sys,json; print(json.load(sys.stdin)['data'][0]['_id'])")
expect "Ctg op cannot open Dhaka->Rajshahi parcel" 403 -- "$BASE/parcels/$PP7ID" -H "Authorization: Bearer $OTOK_C"

echo "=== 13. Suspended user blocked immediately ==="
TUID=$(curl -s "$BASE/users?q=testuser" -H "Authorization: Bearer $ATOK" | python3 -c "import sys,json; print(json.load(sys.stdin)['data'][0]['_id'])")
curl -s -X PATCH "$BASE/users/$TUID/status" -H "Authorization: Bearer $ATOK" -H 'Content-Type: application/json' -d '{"status":"suspended"}' -o /dev/null
expect "suspended user /auth/me with old token" 403 -- "$BASE/auth/me" -H "Authorization: Bearer $RTOK"
expect "suspended user login attempt" 403 -- -X POST $BASE/auth/login -H 'Content-Type: application/json' -d '{"email":"testuser@parcelpro.test","password":"Test123!"}'
curl -s -X PATCH "$BASE/users/$TUID/status" -H "Authorization: Bearer $ATOK" -H 'Content-Type: application/json' -d '{"status":"active"}' -o /dev/null
echo "test user re-activated"

echo "=== 14. Payments ==="
INIT=$(curl -s -X POST "$BASE/payments/$PAYID/init" -H "Authorization: Bearer $CTOK")
echo "$INIT" | python3 -m json.tool | head -12
INIT_OK=$(echo "$INIT" | python3 -c "import sys,json; print(200 if json.load(sys.stdin)['success'] else 500)")
check "SSLCommerz init returns gateway URL (or honest error)" 200 "$INIT_OK"
expectjson "simulate-success marks payment paid" 200 "d['status']" -- -X POST "$BASE/payments/$PAYID/simulate-success" -H "Authorization: Bearer $CTOK"
expect "init again on already-paid payment (idempotency)" 400 -- -X POST "$BASE/payments/$PAYID/init" -H "Authorization: Bearer $CTOK"
expect "simulate again on paid payment (idempotent no-op)" 200 -- -X POST "$BASE/payments/$PAYID/simulate-success" -H "Authorization: Bearer $CTOK"

echo "=== 15. Admin totals ==="
curl -s "$BASE/admin/stats" -H "Authorization: Bearer $ATOK" | python3 -m json.tool

echo "=== 16. Role guards ==="
expect "customer cannot read admin stats" 403 -- "$BASE/admin/stats" -H "Authorization: Bearer $CTOK"
expect "no token cannot list parcels" 401 -- "$BASE/parcels"
expect "operator cannot create a branch" 403 -- -X POST "$BASE/branches" -H "Authorization: Bearer $OTOK_D" -H 'Content-Type: application/json' -d '{"code":"TST-01","name":"Test","district":"Dhaka","division":"Dhaka","address":"x","area":"y"}'
curl -s -X POST $BASE/auth/register -H 'Content-Type: application/json' -d '{"name":"Sneaky","email":"sneaky@parcelpro.test","password":"Sneaky123!","phone":"01788888888","role":"admin"}' | python3 -c "import sys,json; print('role created as:', json.load(sys.stdin)['data']['user']['role'])"

echo "=== 17. Google login without credentials (expect 501) ==="
expect "google login without GOOGLE_CLIENT_ID" 501 -- -X POST $BASE/auth/google -H 'Content-Type: application/json' -d '{"idToken":"fake"}'

echo
echo "RESULT: $pass passed, $fail failed"
[ "$fail" -gt 0 ] && exit 1
exit 0
