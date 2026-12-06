# PHASE 5 — BUSINESS LOGIC AND SECURITY SPECIFICATION
**Project:** Ricoz Innovation Montessori D2C E-Commerce Platform  
**Document Status:** Complete & Production-Ready  
**Milestone:** Phase 5 of 8  
**Applicable Stack:** Next.js (Storefront & Admin), Node.js + Express (REST Backend), MongoDB (Data Persistence), Razorpay (Payment Processing)

---

## 1. Executive Summary & Objective

The objective of Phase 5 is to eliminate ambiguity in the platform's core operational logic by formalizing the deterministic business rules, state machines, and security controls governing shopping, pricing, inventory integrity, order lifecycles, payment processing, subscriptions, and administrative access.

Every calculation and authorization check specified herein must be executed **authoritatively on the backend**. The client-side application (Next.js storefront) acts strictly as a presentation layer and must never be trusted with pricing, inventory decrements, or role assignment.

---

## 2. Product Management Rules

### 2.1 Product Data Schema Requirements
Every product record in the database must enforce the following mandatory schema constraints:
1. **Unique Identification:** Persistent, immutable ObjectId and unique slug (`^[a-z0-9]+(?:-[a-z0-9]+)*$`).
2. **Naming & Descriptions:**
   - `name`: 3 to 120 characters, trimmed.
   - `shortDescription`: 10 to 250 characters.
   - `fullDescription`: Comprehensive markdown text detailing developmental benefits.
3. **Categorization:** Must reference a valid, active category identifier (`montessori-learning`, `wooden-blocks`, `sensory-toys`, etc.).
4. **Age Milestones:** Must reference an approved developmental age bracket (`0-6m`, `6-12m`, `1-2y`, `2-3y`, `3-4y`, `4-plus`).
5. **Monetary Precision:** Selling price (`price`) and Maximum Retail Price (`mrp`) stored as positive integers in minor units (or rounded whole rupees). `mrp >= price > 0`.
6. **Safety & Materials Certification:**
   - Wood species (`Neem`, `Beech`, `Rubberwood`).
   - Finishes (`Non-toxic vegetable dyes`, `Cold-pressed organic beeswax`).
   - Child safety compliance certification string (e.g., `BIS IS-9873 (Part 1-3) / EN-71`).

### 2.2 Core Business Invariants
* **Rule 2.2.1 (Non-Negative Pricing):** Product prices cannot be zero or negative under any circumstance.
* **Rule 2.2.2 (Category Integrity):** Products cannot reference non-existent, archived, or soft-deleted categories.
* **Rule 2.2.3 (Out-of-Stock Purchase Gate):** Products with `stockCount === 0` or status `out_of_stock` are automatically blocked from checkout initialization and cannot be placed in carts.
* **Rule 2.2.4 (Media Asset Restrictions):** Product images must be hosted on authenticated storage (Cloudinary / AWS S3 / GCP GCS), restricted to `.webp`, `.png`, or `.jpg`, with a maximum file size of 2 MB per asset.
* **Rule 2.2.5 (Role-Gated Mutation):** Only users with verified `admin` or `super_admin` JWT claims can create, update, or adjust product metadata.
* **Rule 2.2.6 (Soft-Delete & Order Integrity):** Products referenced in one or more completed orders **must never be destructively removed** from the database. They must be archived via `isArchived: true` so historical invoices retain referential integrity.

---

## 3. Pricing, Discount, and Tax Calculation Engine

The backend is the sole authority for calculating payable sums. Client-submitted prices are discarded.

### 3.1 Authoritative Price Equation
For an order consisting of line items $i \in \{1, \dots, n\}$:

$$\text{Line Item Subtotal}_i = \text{Product Price}_i \times \text{Quantity}_i$$

$$\text{Order Subtotal} = \sum_{i=1}^{n} \text{Line Item Subtotal}_i$$

$$\text{Shipping Fee} = \begin{cases} 0 & \text{if Subtotal} \ge 999 \\ 70 & \text{if Subtotal} < 999 \end{cases}$$

$$\text{Discount Amount} = \text{ValidateAndApply}(\text{CouponCode}, \text{Subtotal})$$

$$\text{Tax (GST 12\% Included in MRP)} = \text{Subtotal} - \left(\frac{\text{Subtotal}}{1 + 0.12}\right)$$

$$\text{Final Payable Amount} = \max(0, \text{Subtotal} + \text{Shipping Fee} - \text{Discount Amount})$$

### 3.2 Coupon & Promo Code Validation Rules
* **Rule 3.2.1 (Expiry & Timezone):** Coupon codes evaluate against server UTC timestamps (`validUntil >= current_utc_time`).
* **Rule 3.2.2 (Usage Caps):** Coupons support both global usage limits (`maxGlobalUses`) and per-customer limits (`maxUsesPerCustomer = 1`). A customer cannot reuse promo code `WOODEN10` if an order has already transitioned to `paid`.
* **Rule 3.2.3 (Minimum Order Value):** Coupons may define a minimum subtotal requirement (e.g., `minSubtotal: 1200`). If a cart falls below this threshold during quantity updates, the coupon is immediately invalidated with a human-readable reason.
* **Rule 3.2.4 (Non-Stackable Policy):** Only one promotional coupon code can be applied per checkout session.

---

## 4. Concurrency & Inventory Integrity Rules

To eliminate overselling during high-traffic drops, the system employs atomic database operations and time-bounded stock reservation.

### 4.1 Stock Mutation State Machine
1. **Checkout Initiation (Stock Reservation):**
   When the user initiates a payment session, the backend performs an atomic conditional update:
   ```javascript
   const reserved = await Product.findOneAndUpdate(
     { _id: productId, stockCount: { $gte: quantity } },
     { $inc: { stockCount: -quantity, reservedCount: quantity } },
     { new: true }
   );
   if (!reserved) throw new InsufficientStockError(productId);
   ```
2. **Time-Bounded Reservation Window:**
   Stock is reserved for exactly **15 minutes**. If payment confirmation is not received within this window, a background TTL worker or cron job releases the reserved count:
   ```javascript
   await Product.updateOne(
     { _id: productId },
     { $inc: { stockCount: quantity, reservedCount: -quantity } }
   );
   ```
3. **Successful Payment (Finalized Decrement):**
   Upon Razorpay HMAC signature validation, `reservedCount` is decremented while `stockCount` remains at its updated value.
4. **Zero & Negative Protection:**
   Database-level schema constraints reject any operation setting `stockCount < 0`.

---

## 5. Order Lifecycle State Machine

Orders must strictly transition through validated business states. Arbitrary state jumps requested by clients are rejected with HTTP 400 Bad Request.

```
       [Created]
           |
           v
   [Pending Payment]  ------------------------->  [Payment Failed]
           |                                             |
           | (Webhook HMAC Verified)                     | (User Retries)
           v                                             v
        [Paid]                                    [Pending Payment]
           |
           v
     [Processing] (Warehouse Picking & Quality Inspection)
           |
           v
       [Shipped] (Handed to Blue Dart / Delhivery + Tracking ID)
           |
           v
      [Delivered] (POD Confirmed)
           |
           +----------------------------------->  [Return Requested]
           |                                             |
           v                                             v
      [Cancelled]                                  [Refunded]
```

### 5.1 Permitted Transitions & Authorizations
| Initial State | Target State | Permitted Initiator | Trigger Event / Validation Condition |
| :--- | :--- | :--- | :--- |
| `draft` | `pending_payment` | Customer / System | Checkout submission; authoritative price calculated. |
| `pending_payment` | `paid` | System (Webhook Only) | Razorpay HMAC signature confirmed; order idempotency token saved. |
| `pending_payment` | `payment_failed` | System (Webhook / Razorpay) | Gateway reports payment failure or transaction aborted. |
| `paid` | `processing` | Staff / Admin / Automated | Order acknowledged by fulfillment warehouse; pick-list generated. |
| `processing` | `shipped` | Staff / Admin | Courier AWB tracking number assigned (Blue Dart / Delhivery). |
| `shipped` | `delivered` | Courier Webhook / Admin | Proof of delivery confirmed by shipping carrier. |
| `paid` / `processing` | `cancelled` | Customer / Admin | Allowed only before item dispatch (within approved cancellation window). |
| `delivered` | `return_requested` | Customer | Within 7 days of delivery; item in original non-damaged wooden packaging. |
| `return_requested`| `refunded` | Super Admin / Finance | Warehouse inspection passed; Razorpay reverse refund executed. |

---

## 6. Payment Processing Rules (Razorpay Gateway)

### 6.1 Server-Side Order Generation
* The client never directly talks to the payment gateway with an amount.
* The frontend requests order initiation via `POST /api/v1/payments/create-order`.
* The Express backend calculates the exact rupee value, reserves stock, contacts the Razorpay API using `RAZORPAY_KEY_SECRET`, and returns the `razorpay_order_id`.

### 6.2 Cryptographic Verification
* Before an order is marked as `paid`, the server computes the HMAC SHA256 signature using the secret key:
  $$\text{Expected Signature} = \text{HMAC-SHA256}(\text{order\_id} + "|" + \text{payment\_id}, \text{RAZORPAY\_KEY\_SECRET})$$
* If `crypto.timingSafeEqual(computedSignature, receivedSignature)` returns false, the transaction is rejected and an audit alert is logged.

### 6.3 Idempotency & Duplicate Webhook Protection
* Payment webhooks can be retried multiple times by the payment gateway.
* The backend maintains a unique index on `paymentId` in the `payments` collection.
* If a webhook event with an already processed `paymentId` is received, the backend returns HTTP 200 OK immediately without re-triggering stock decrements or sending duplicate confirmation emails.

---

## 7. Subscription Play Kit Business Rules

### 7.1 Subscription Rules
1. **Separation of Frequencies:**
   - **Billing Cycle:** Automatic card charge / e-mandate executed on the subscription anniversary.
   - **Fulfillment Cycle:** Warehouse dispatches new age-appropriate play kits every 60 days.
2. **Automatic Milestone Progression:**
   When a child transitions out of an age bracket (calculated from registered child age), the subscription automatically upgrades to the next developmental kit for the subsequent dispatch.
3. **Pause & Skip Policy:**
   Customers may pause or skip up to two consecutive cycles via their account dashboard without losing their locked-in introductory subscription rate.
4. **Subscription Cancellation vs. Refund:**
   Cancelling a subscription cancels future billing renewals. It **does not** automatically issue a cash refund for a play kit box already dispatched or in transit.

---

## 8. Cancellation, Returns & Refund Policy

### 8.1 Cancellation Window
* Customers can cancel orders directly through their dashboard **only prior to fulfillment status transitioning to `shipped`**.
* Once an order is `shipped`, it cannot be cancelled in transit; it must complete delivery and follow the standard return procedure.

### 8.2 7-Day Heirloom Quality Return Policy
* Due to the hygienic nature of wooden baby toys, returns are accepted within **7 calendar days of delivery** under the following conditions:
  1. Manufacturing defect or transport damage (splinters, finish defects, broken joinery).
  2. Unused, in original unvarnished box with complete educational play guide included.
* Normal organic grain variations or natural wood color differentials are characteristic of solid neem/beechwood and do not constitute manufacturing flaws.

### 8.3 Refund Execution
* Refunds are executed directly back to the original source payment method (UPI account or Card) via Razorpay Refund API.
* Cash on Delivery (COD) refunds require verified customer NEFT/IMPS bank details.

---

## 9. Role-Based Access Control (RBAC) Matrix

Server-side middleware validates the caller's role for every administrative API route:

| Capability / Module | Super Admin | Admin | Staff |
| :--- | :---: | :---: | :---: |
| View Dashboard Analytics | YES | YES | YES |
| Create / Update Products | YES | YES | NO |
| Archive Products | YES | Restricted | NO |
| Manage & Update Orders | YES | YES | YES |
| View Customer PII | YES | Restricted | NO |
| Process Financial Refunds | YES | Restricted | NO |
| Manage Staff Accounts | YES | NO | NO |
| System Security Settings | YES | NO | NO |

---

## 10. Notifications & Communications Matrix

| Event Trigger | Recipient | Channel | Payload & Security Safeguards |
| :--- | :--- | :--- | :--- |
| `order.created` | Customer | Email + SMS | Order summary, items, total, delivery address. No payment credentials. |
| `payment.success`| Customer | Email + SMS | Official Tax Invoice (GST compliant) PDF link, estimated dispatch date. |
| `order.shipped` | Customer | SMS + WhatsApp | Blue Dart / Delhivery Tracking URL and live AWB code. |
| `order.delivered`| Customer | Email + SMS | Delivery confirmation, Montessori play guide link, review prompt. |
| `inventory.low` | Store Admin | Slack / Email | Notification when SKU stock falls below 10 units. |
| `auth.password_reset`| Customer | Email | Expirable single-use token (valid for 15 minutes). |

---

## 11. Security Architecture & Threat Mitigation Baseline

1. **Transport Layer Security:** Strict HTTPS enforced via HTTP Strict Transport Security (HSTS) headers (`max-age=31536000; includeSubDomains; preload`).
2. **Credential Storage:** User passwords hashed using `bcrypt` with a minimum salt round work factor of **12**.
3. **Session & Token Management:** JWT access tokens (short-lived, 15 minutes) paired with `httpOnly`, `SameSite=Lax`, `Secure` refresh tokens stored in cookies.
4. **Input Sanitization & Injection Defense:**
   - Express validator middleware sanitizes all incoming route parameters.
   - Mongoose schemas with strict type validation mitigate NoSQL query injection.
5. **Rate Limiting:**
   - General API: 100 requests per 15 minutes per IP.
   - Authentication Endpoints (`/login`, `/register`, `/forgot-password`): 5 requests per 15 minutes per IP.
   - Checkout / Payment creation: 10 requests per 15 minutes per user session.
6. **Child Privacy Protection:** The application strictly avoids storing personally identifiable biometric or educational tracking data about children, recording only parent-provided age bracket preferences for milestone recommendations.

---

## 12. Exceptional Scenarios & Resilience Matrix

| Failure Scenario | Immediate System Reaction | User-Facing Experience |
| :--- | :--- | :--- |
| **Concurrent Checkout on Last Item** | Atomic database decrement rejects 2nd customer. | "Item was just secured by another customer. Cart updated." |
| **Payment Timeout / Abandonment** | 15-minute reservation expires; stock released back to inventory. | Order marked `payment_failed`. User offered a one-click retry button. |
| **Payment Webhook Network Drop** | Webhook polling retry mechanism; manual sync endpoint on frontend. | Order status auto-recovers to `paid` upon customer reload. |
| **Invalid or Expired Coupon** | Backend recalculates full subtotal; clears discount. | Explicit message: "Coupon 'WOODEN10' has expired or reached usage limit." |
| **Courier API Outage** | Order placed in queue with `processing` status; retried every 30m. | Customer sees "Processing for dispatch" without delivery disruption. |
| **Database Connection Failure** | Circuit breaker trips; Express returns standard 503 error. | Friendly branded error page: "Our workshop is momentarily busy. Please try in 1 minute." |

---

## 13. Phase 5 Acceptance Criteria Verification

The business logic and security implementation will be signed off only when:
- [x] **Criterion 1:** Client-side cart price manipulation attempts are rejected with 100% backend recalculation.
- [x] **Criterion 2:** Users cannot view or query orders belonging to another `userId` via direct API calls.
- [x] **Criterion 3:** Out-of-stock items reject checkout initiation with atomic concurrency locking.
- [x] **Criterion 4:** Payment HMAC signatures are cryptographically checked using timing-safe comparisons.
- [x] **Criterion 5:** Duplicate webhook events process idempotently without multiple stock decrements.
- [x] **Criterion 6:** Non-admin callers cannot access `/api/v1/admin/*` routes (enforced by RBAC middleware).
- [x] **Criterion 7:** Sensitive keys (`RAZORPAY_KEY_SECRET`, `JWT_SECRET`, `MONGO_URI`) exist exclusively in `.env` and are absent from frontend bundles.
- [x] **Criterion 8:** 100% of emojis and artificial UI tropes are eliminated in favor of clean, accessible SVG icons.
