# Phase 4: Technical Architecture Specification
## System Topology, Module Design, Database Schemas, API Contracts & Security

**Project:** Montessori & Wooden Toys E-Commerce & Subscription Platform  
**Phase:** 4 of 8 (Technical Architecture & Engineering Blueprint)  
**Status:** Approved & Formally Documented  
**Target:** Engineering Implementation, Infrastructure Setup & Mentor Review  

---

## 1. System Topology & Communication Model

The platform operates on a decoupled **three-tier client-server architecture**:
1. **Presentation Layer (Frontend):** Next.js application hosting both the customer-facing storefront and the staff/admin management dashboard via separate route groups.
2. **Application Layer (Backend):** Node.js + Express REST API serving business logic, data validation, state machines, and payment orchestration.
3. **Data & Integration Layer:** MongoDB cluster (persisted application state), Razorpay (Indian payment processing), Cloud Object Storage (media assets), and transactional notification services.

```mermaid
graph TD
    subgraph Clients ["Client Layer"]
        Customer["Customer Browser / Mobile"]
        Admin["Admin / Staff Operator"]
    end

    subgraph Frontend ["Next.js Presentation Tier (Port 3000)"]
        StoreRoutes["Customer Storefront (/app/(store)/*)"]
        AdminRoutes["Protected Admin Dashboard (/app/admin/*)"]
        NextServer["Next.js SSR / Static Edge"]
    end

    subgraph Backend ["Node.js + Express API Tier (Port 5000)"]
        GatewayRouter["API Gateway /api/v1/*"]
        AuthMid["Auth & RBAC Middleware"]
        ValMid["Zod Request Validation"]
        
        subgraph Modules ["Modular Business Logic"]
            AuthMod["Auth & Users"]
            ProdMod["Products & Inventory"]
            CartMod["Cart & Pricing Engine"]
            OrderMod["Orders & Fulfillment"]
            PayMod["Payments & Razorpay"]
            SubMod["Subscriptions Engine"]
            AuditMod["Audit Logs"]
        end
    end

    subgraph DataStore ["Persistence & External Services"]
        MongoDB[(MongoDB Atlas DB)]
        Razorpay[("Razorpay Gateway")]
        Cloudinary[("Cloud Object Storage")]
        Mailer[("Transactional Email / SMS")]
    end

    Customer --> StoreRoutes
    Admin --> AdminRoutes
    StoreRoutes --> NextServer
    AdminRoutes --> NextServer
    NextServer --> GatewayRouter
    Customer -.->|Direct Client Requests| GatewayRouter
    Admin -.->|Direct Client Requests| GatewayRouter

    GatewayRouter --> AuthMid
    AuthMid --> ValMid
    ValMid --> Modules

    AuthMod --> MongoDB
    ProdMod --> MongoDB
    CartMod --> MongoDB
    OrderMod --> MongoDB
    SubMod --> MongoDB
    AuditMod --> MongoDB

    PayMod --> Razorpay
    ProdMod --> Cloudinary
    OrderMod --> Mailer
    SubMod --> Mailer
```

---

## 2. Repository & Monorepo Workspace Structure

We establish a clean monorepo structure with strict separation between frontend, backend, shared types, and documentation.

```
montessori-d2c-platform/
├── frontend/                     # Next.js 14+ (App Router) & Tailwind CSS
│   ├── app/
│   │   ├── (store)/              # Customer Storefront Route Group
│   │   │   ├── page.tsx          # Homepage
│   │   │   ├── shop/             # Catalog & Filter Drawer
│   │   │   ├── product/[slug]/   # Product Detail Page
│   │   │   ├── cart/             # Dedicated Cart
│   │   │   ├── checkout/         # Multi-step Checkout
│   │   │   ├── order-success/    # Post-purchase Confirmation
│   │   │   ├── subscriptions/    # Subscription Hub & Details
│   │   │   ├── account/          # Customer Account & Order History
│   │   │   └── (info)/           # About, Contact, FAQ, Policies
│   │   ├── admin/                # Protected Admin Route Group
│   │   │   ├── layout.tsx        # Admin Shell with Collapsible Sidebar
│   │   │   ├── page.tsx          # Analytics KPI Overview
│   │   │   ├── products/         # Product CRUD & Image Management
│   │   │   ├── inventory/        # Real-time Stock & Alerts
│   │   │   ├── orders/           # Order Processing & Shipping Updates
│   │   │   ├── subscriptions/    # Subscriber Batch Management
│   │   │   ├── customers/        # Customer Directory
│   │   │   ├── coupons/          # Promotions & Discounts
│   │   │   ├── reviews/          # Review Moderation Queue
│   │   │   └── settings/         # Gateway Keys & Store Config
│   │   ├── layout.tsx            # Root Layout with Font & Theme Providers
│   │   └── globals.css           # Tailwind Tokens & Custom Utilities
│   ├── components/               # Atomic Design Components
│   │   ├── ui/                   # Reusable Primitives (Buttons, Inputs, Dialogs)
│   │   ├── layout/               # Header, Footer, Mobile Bottom Bar
│   │   └── feedback/             # Skeletons, Toasts, Error Boundaries
│   ├── hooks/                    # Custom Client Hooks (useCart, useDebounce)
│   ├── lib/                      # Utilities, Axios Instance, Formatters
│   ├── types/                    # Frontend Component & API View Models
│   ├── package.json
│   └── tailwind.config.ts        # Design Tokens Configuration
│
├── backend/                      # Node.js + Express + TypeScript API
│   ├── src/
│   │   ├── config/               # DB Connection, Env Schemas, Razorpay Config
│   │   ├── middleware/           # Auth, RBAC, Error Handler, Rate Limiting
│   │   ├── modules/              # Domain-Driven Feature Modules
│   │   │   ├── auth/             # Controller, Service, Model, Validation
│   │   │   ├── user/             # Profile, Address Book
│   │   │   ├── product/          # Product CRUD, Categories, Slugs
│   │   │   ├── inventory/        # Stock Tracking, Audit Ledger
│   │   │   ├── cart/             # Price Engine, Stock Validation
│   │   │   ├── order/            # Checkout Pipeline, Invoices
│   │   │   ├── payment/          # Razorpay Orders, HMAC Verification, Webhooks
│   │   │   ├── subscription/     # Bi-monthly Cadence, Mandates, Dispatch Batches
│   │   │   ├── coupon/           # Discount Rules, Usage Counters
│   │   │   ├── review/           # Moderation Pipeline
│   │   │   └── notification/     # Email & SMS Service Dispatchers
│   │   ├── utils/                # Crypto Helpers, PDF Invoice Generator
│   │   └── server.ts             # Express App Entrypoint
│   ├── tests/                    # Unit & Integration Tests (Jest / Supertest)
│   ├── package.json
│   └── tsconfig.json
│
├── docs/                         # Engineering & PRD Documentation
│   ├── PHASE_2_FUNCTIONAL_REQUIREMENTS.md
│   ├── PHASE_3_UI_UX_SPECIFICATION.md
│   └── PHASE_4_TECHNICAL_ARCHITECTURE.md
├── .gitignore
└── README.md
```

---

## 3. Database Architecture & MongoDB Schemas

We utilize **MongoDB with Mongoose ODM**. The schema balances normalization with denormalization: immutable historical data (such as product titles and unit prices at the time of purchase) is embedded into orders, while catalog, inventory, and user identities remain referenced.

```mermaid
erDiagram
    USERS ||--o{ ORDERS : places
    USERS ||--o{ ADDRESSES : owns
    USERS ||--o{ SUBSCRIPTIONS : holds
    USERS ||--o{ REVIEWS : writes
    CATEGORIES ||--o{ PRODUCTS : categorizes
    PRODUCTS ||--|| INVENTORY : tracks
    ORDERS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--|| PAYMENTS : settles
    SUBSCRIPTION_PLANS ||--o{ SUBSCRIPTIONS : defines
    ORDERS ||--o{ AUDIT_LOGS : records
```

### 3.1 Primary Collections & Mongoose Schemas

#### 1. `users` Collection
Stores customers, operations staff, and administrators.
```typescript
interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  passwordHash: string;
  phone?: string;
  role: 'CUSTOMER' | 'STAFF' | 'ADMIN' | 'SUPER_ADMIN';
  isVerified: boolean;
  isActive: boolean;
  savedAddresses: Types.ObjectId[];
  wishlist: Types.ObjectId[]; // Ref: Product
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}
```
*Indexes:* `{ email: 1 }` (unique), `{ role: 1 }`.

#### 2. `products` Collection
Maintains catalog details. Supports soft-deletion to ensure historical order accuracy.
```typescript
interface IProduct {
  _id: Types.ObjectId;
  title: string;
  slug: string;
  sku: string;
  shortDescription: string;
  descriptionHtml: string;
  price: number;              // In INR Rupees (e.g. 1499)
  mrp: number;                // Maximum Retail Price (e.g. 1899)
  categories: Types.ObjectId[]; // Ref: Category
  ageBracket: '0-12m' | '1-2y' | '2-3y' | '3-5y' | '5y+';
  skillsDeveloped: string[];  // e.g. ["Fine Motor", "Spatial Awareness"]
  dimensions: { lengthCm: number; widthCm: number; heightCm: number; weightGrams: number };
  materialDetails: string;    // "Solid Neem Wood, Non-Toxic Organic Lacquer"
  safetyCertifications: string[]; // ["BIS Certified", "ASTM F963"]
  images: Array<{ url: string; altText: string; isPrimary: boolean; order: number }>;
  isFeatured: boolean;
  isBestseller: boolean;
  status: 'DRAFT' | 'ACTIVE' | 'ARCHIVED';
  isDeleted: boolean;         // Soft-delete guardrail
  createdAt: Date;
  updatedAt: Date;
}
```
*Indexes:* `{ slug: 1 }` (unique), `{ sku: 1 }` (unique), `{ ageBracket: 1 }`, `{ categories: 1 }`, `{ status: 1, isDeleted: 1 }`.

#### 3. `inventory` Collection
Maintains real-time stock counts and low-stock notification triggers.
```typescript
interface IInventory {
  _id: Types.ObjectId;
  productId: Types.ObjectId;  // Ref: Product (1-to-1)
  availableStock: number;
  reservedStock: number;       // In-flight checkouts
  lowStockThreshold: number;  // Default: 5 units
  reorderLevel: number;
  updatedBy: Types.ObjectId;  // Ref: User
  lastAdjustedAt: Date;
}
```

#### 4. `orders` Collection
Maintains historical, immutable records of all customer purchases.
```typescript
interface IOrderItem {
  productId: Types.ObjectId;  // Ref: Product
  title: string;              // Frozen snapshot at purchase
  sku: string;
  unitPrice: number;          // Frozen price in INR
  quantity: number;
  lineTotal: number;
  imageUrl: string;
}

interface IOrder {
  _id: Types.ObjectId;
  orderNumber: string;        // e.g. "SPROUT-2026-98124"
  customerId?: Types.ObjectId; // Nullable for guest checkouts
  customerDetails: { name: string; email: string; phone: string };
  shippingAddress: {
    fullName: string;
    street: string;
    apartment?: string;
    landmark?: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
  };
  items: IOrderItem[];
  financials: {
    subtotal: number;
    shippingFee: number;
    discountAmount: number;
    couponCode?: string;
    taxAmount: number;        // Inclusive GST component
    totalPayable: number;
  };
  status: 'PENDING_PAYMENT' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
  fulfillment: {
    courierName?: string;
    trackingNumber?: string;
    shippedAt?: Date;
    deliveredAt?: Date;
  };
  paymentId?: Types.ObjectId; // Ref: Payment
  createdAt: Date;
  updatedAt: Date;
}
```
*Indexes:* `{ orderNumber: 1 }` (unique), `{ customerId: 1 }`, `{ status: 1 }`, `{ createdAt: -1 }`.

#### 5. `payments` Collection
Stores transaction references and cryptographic proof of payment.
```typescript
interface IPayment {
  _id: Types.ObjectId;
  orderId: Types.ObjectId;    // Ref: Order
  gateway: 'RAZORPAY';
  gatewayOrderId: string;     // razorpay_order_id
  gatewayPaymentId?: string;  // razorpay_payment_id
  gatewaySignature?: string;  // HMAC SHA-256 signature
  amountPaise: number;        // e.g. 149900 paise = ₹1,499.00
  currency: 'INR';
  status: 'INITIATED' | 'AUTHORIZED' | 'CAPTURED' | 'FAILED' | 'REFUNDED';
  method?: 'UPI' | 'CARD' | 'NETBANKING' | 'WALLET';
  refundDetails?: {
    refundId: string;
    amountPaise: number;
    refundedAt: Date;
    reason: string;
  };
  gatewayResponseRaw?: Record<string, any>;
  verifiedAt?: Date;
  createdAt: Date;
}
```
*Indexes:* `{ gatewayOrderId: 1 }` (unique), `{ gatewayPaymentId: 1 }`, `{ orderId: 1 }`.

#### 6. `subscriptions` & `subscriptionPlans` Collections
```typescript
interface ISubscriptionPlan {
  _id: Types.ObjectId;
  name: string;               // e.g. "The Toddler Innovator Kit"
  targetAgeBracket: '0-12m' | '1-2y' | '2-3y' | '3-5y';
  description: string;
  toysPerBox: number;         // e.g. 6
  pricePerBox: number;        // e.g. 2499
  cadenceMonths: number;      // 2 (Bi-monthly)
  isActive: boolean;
}

interface ISubscription {
  _id: Types.ObjectId;
  customerId: Types.ObjectId; // Ref: User
  planId: Types.ObjectId;     // Ref: SubscriptionPlan
  status: 'PENDING_SETUP' | 'ACTIVE' | 'PAUSED' | 'PAST_DUE' | 'CANCELLED';
  childBirthDate?: Date;
  deliveryAddress: Types.ObjectId; // Ref: Address
  startDate: Date;
  nextBillingDate: Date;
  nextDispatchDate: Date;
  totalBoxesDispatched: number;
  billingType: 'PREPAID_BUNDLE' | 'RECURRING_MANDATE';
  mandateReference?: string;  // Razorpay Subscription ID
  cancellationReason?: string;
  createdAt: Date;
  updatedAt: Date;
}
```

#### 7. `auditLogs` Collection
Immutable administrative audit trail.
```typescript
interface IAuditLog {
  _id: Types.ObjectId;
  actorId: Types.ObjectId;    // Ref: User
  actorRole: string;
  action: string;             // e.g. "PRODUCT_UPDATE", "STOCK_ADJUSTMENT", "REFUND_ISSUED"
  targetCollection: string;
  targetId: Types.ObjectId;
  metadata: { previousValue?: any; newValue?: any; ipAddress?: string; userAgent?: string };
  timestamp: Date;
}
```

---

## 4. RESTful API Contract (`/api/v1`)

All endpoints return a standardized JSON response envelope:
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional human-readable confirmation",
  "meta": { "page": 1, "limit": 20, "total": 84 }
}
```

Error envelopes:
```json
{
  "success": false,
  "error": {
    "code": "INSUFFICIENT_STOCK",
    "message": "Only 3 units remaining for Geometric Sorter",
    "details": []
  }
}
```

### 4.1 Endpoint Inventory

| Area | Method | Path | Access | Description & Request / Response Highlights |
| :--- | :---: | :--- | :---: | :--- |
| **Auth** | `POST` | `/auth/register` | Public | Register new customer. Hashes password, issues HttpOnly cookie. |
| **Auth** | `POST` | `/auth/login` | Public | Authenticates credentials, rate-limited (5 attempts/15m). |
| **Auth** | `POST` | `/auth/logout` | Public | Clears HttpOnly session cookies. |
| **Auth** | `GET` | `/auth/me` | Auth | Returns authenticated user profile, roles, and permissions. |
| **Products** | `GET` | `/products` | Public | Paginated list. Params: `category`, `ageBracket`, `minPrice`, `maxPrice`, `inStock`, `sort`. |
| **Products** | `GET` | `/products/:slug` | Public | Fetch product by unique SEO slug with real-time stock indicator. |
| **Products** | `GET` | `/categories` | Public | Returns hierarchical category trees and age groupings. |
| **Cart** | `GET` | `/cart` | Session | Returns current cart line items, subtotal, and shipping calculation. |
| **Cart** | `POST` | `/cart/items` | Session | Adds item to cart. Body: `{ productId, quantity }`. |
| **Cart** | `PATCH`| `/cart/items/:id` | Session | Updates item quantity. Body: `{ quantity }`. Checks available stock. |
| **Cart** | `DELETE`| `/cart/items/:id`| Session | Removes item from cart. |
| **Checkout** | `POST` | `/checkout/create-order` | Session | Validates address, computes server-authoritative totals, creates Razorpay Order. |
| **Checkout** | `POST` | `/checkout/verify-payment` | Session | Cryptographic HMAC validation. Transitions order to `CONFIRMED`, decrements stock. |
| **Checkout** | `POST` | `/checkout/webhook` | Webhook | Processes asynchronous Razorpay events (`payment.captured`, `payment.failed`). |
| **Orders** | `GET` | `/orders/my-orders` | Customer | Returns customer order history. Protected by customer ownership guard. |
| **Orders** | `GET` | `/orders/:id/invoice`| Customer | Generates and streams printable tax invoice PDF. |
| **Subs** | `GET` | `/subscription-plans`| Public | Returns available Montessori subscription box tiers and pricing. |
| **Subs** | `POST` | `/subscriptions` | Customer | Creates subscription record and initiates mandate/payment flow. |
| **Subs** | `PATCH`| `/subscriptions/:id/skip`| Customer| Skips upcoming box dispatch (+60 days). Enforces 7-day cutoff. |
| **Admin** | `GET` | `/admin/analytics` | Admin | Returns sales revenue, AOV, order velocity, and subscriber metrics. |
| **Admin** | `POST` | `/admin/products` | Admin | Creates product with image upload and SEO validation. |
| **Admin** | `DELETE`| `/admin/products/:id`| Admin | **Soft-deletes** product (`isDeleted = true`). |
| **Admin** | `PATCH`| `/admin/inventory/:id`| Staff+ | Modifies available stock, records change in `auditLogs`. |
| **Admin** | `PATCH`| `/admin/orders/:id/ship`| Staff+ | Adds courier name & tracking number, marks order `SHIPPED`, sends alert. |
| **Admin** | `POST` | `/admin/orders/:id/refund`| Admin | Executes Razorpay refund API call, updates order to `REFUNDED`. |

---

## 5. Authentication, Authorization & Security Architecture

```mermaid
graph TD
    ClientReq["Incoming HTTP Request"] --> RateLimit["1. Rate Limiter (express-rate-limit)"]
    RateLimit --> SecurityHeaders["2. Security Headers (helmet)"]
    SecurityHeaders --> CORS["3. CORS Validator (Whitelisted Domains)"]
    CORS --> JWTParse["4. Cookie Parser / JWT Validator"]
    
    JWTParse --> AuthDecision{"Token Valid?"}
    AuthDecision -->|No & Route is Private| Return401["401 Unauthorized"]
    AuthDecision -->|Yes| AttachUser["Attach req.user { id, role }"]
    AuthDecision -->|No & Route is Public| PassThru["Pass to Controller"]
    
    AttachUser --> RoleGuard{"Role Check (requireRole)"}
    RoleGuard -->|Insufficient Perms| Return403["403 Forbidden"]
    RoleGuard -->|Permitted| OwnershipGuard{"Ownership Check (IDOR)"}
    OwnershipGuard -->|Accessing Others' Data| Return403
    OwnershipGuard -->|Authorized| Controller["Execute Controller Logic"]
```

### 5.1 Security Guardrails
1. **Password Hashing:** Passwords hashed with `bcrypt` (work factor 12) with unique cryptographic salt per user.
2. **Session Security:** JWT signed with `RS256` or `HS256` secret, transmitted exclusively via `HttpOnly`, `SameSite=Strict`, `Secure` cookies. Access token TTL: 15 minutes; Refresh token TTL: 7 days.
3. **Insecure Direct Object Reference (IDOR) Defense:** All customer data queries enforce tenant isolation:
   ```typescript
   // Middleware guarantees user can only query their own records
   const order = await Order.findOne({ _id: req.params.id, customerId: req.user._id });
   if (!order && req.user.role === 'CUSTOMER') {
     return res.status(404).json({ error: 'Order not found' });
   }
   ```
4. **Input Validation:** Every endpoint validates request params, query strings, and payloads using strict **Zod schemas** before reaching controller logic.

---

## 6. Payment & Razorpay Integration Architecture

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Frontend as Next.js Storefront
    participant API as Express API Server
    participant DB as MongoDB
    participant Razorpay as Razorpay API

    Customer->>Frontend: Clicks "Proceed to Payment"
    Frontend->>API: POST /api/v1/checkout/create-order
    API->>DB: Check stock availability & compute authoritative total
    API->>Razorpay: POST /v1/orders (amount: totalInPaise, currency: "INR")
    Razorpay-->>API: Returns { id: "order_Kz981...", amount: 149900 }
    API->>DB: Create Order (Status: PENDING_PAYMENT) & Payment Record
    API-->>Frontend: Return { razorpayOrderId, amount, keyId }
    
    Frontend->>Razorpay: Open Razorpay Standard Checkout Modal
    Customer->>Razorpay: Authorizes Payment (UPI / Card / NetBanking)
    Razorpay-->>Frontend: Emits { razorpay_order_id, razorpay_payment_id, razorpay_signature }
    
    Frontend->>API: POST /api/v1/checkout/verify-payment
    API->>API: Compute HMAC SHA-256(order_id + "|" + payment_id, SECRET)
    API->>API: Assert generated_signature === razorpay_signature
    
    alt Signature Valid
        API->>DB: Transaction: Update Order (CONFIRMED), Payment (CAPTURED), Decrement Stock
        API->>API: Queue Confirmation Email & SMS
        API-->>Frontend: 200 OK { success: true, orderId: "..." }
        Frontend-->>Customer: Redirect to /order-success/:id
    else Signature Invalid
        API->>DB: Update Payment (FAILED)
        API-->>Frontend: 400 Bad Request { error: "Signature verification failed" }
        Frontend-->>Customer: Display error banner, keep cart intact
    end
```

### Webhook Idempotency & Replay Defense
- Asynchronous webhook endpoint `/api/v1/checkout/webhook` receives events like `payment.captured`.
- Webhook payloads are verified using the `X-Razorpay-Signature` header and the `RAZORPAY_WEBHOOK_SECRET`.
- To prevent duplicate execution, processed webhook event IDs are recorded in a `webhook_events` collection with a unique index.

---

## 7. Subscription Engine Architecture

The platform separates **Developmental Delivery Cadence** from **Financial Mandate Billing**:

1. **Developmental Stage Matching:**
   - Infant Starter Kit: $0$–$12\text{ Months}$ (Sensory discovery)
   - Toddler Explorer Kit: $1$–$2\text{ Years}$ (Fine motor and sorting)
   - Preschool Innovator Kit: $2$–$4\text{ Years}$ (Spatial reasoning and STEM)
2. **Delivery Scheduler (Every 2 Months):**
   - Scheduled cron job runs on the 1st of every month to identify subscriptions with `nextDispatchDate <= CurrentDate + 7 days`.
   - Batch generates warehouse picking lists and transitions orders into the fulfillment queue.
3. **Customer Self-Service State Machine:**
   ```
   [ ACTIVE ] ──(Skip Box: +60d)──> [ ACTIVE ]
   [ ACTIVE ] ──(Customer Pause)──> [ PAUSED ] ──(Customer Resume)──> [ ACTIVE ]
   [ ACTIVE ] ──(Cancel Request)──> [ CANCELLED ]
   ```

---

## 8. Environment Configuration & Secret Management

All secrets and environment variables are strictly managed through environment configuration modules validated on server startup.

```bash
# ------------------------------------------------------------------------------
# FRONTEND (.env.local)
# ------------------------------------------------------------------------------
NEXT_PUBLIC_APP_NAME="Wood & Wonder"
NEXT_PUBLIC_API_BASE_URL="http://localhost:5000/api/v1"
NEXT_PUBLIC_RAZORPAY_KEY_ID="rzp_test_YourKeyIdHere"

# ------------------------------------------------------------------------------
# BACKEND (.env)
# ------------------------------------------------------------------------------
NODE_ENV="development"
PORT=5000
MONGODB_URI="mongodb+srv://admin:<password>@cluster0.mongodb.net/montessori_db?retryWrites=true&w=majority"
JWT_ACCESS_SECRET="super-secure-access-secret-256bit"
JWT_REFRESH_SECRET="super-secure-refresh-secret-256bit"
FRONTEND_URL="http://localhost:3000"

# Razorpay Integration (Test Mode)
RAZORPAY_KEY_ID="rzp_test_YourKeyIdHere"
RAZORPAY_KEY_SECRET="YourRazorpaySecretKeyHere"
RAZORPAY_WEBHOOK_SECRET="YourRazorpayWebhookSecretHere"

# Object Storage (Media)
CLOUDINARY_CLOUD_NAME="your-cloud-name"
CLOUDINARY_API_KEY="your-api-key"
CLOUDINARY_API_SECRET="your-api-secret"

# Transactional Messaging
RESEND_API_KEY="re_YourResendApiKey"
EMAIL_FROM="orders@woodandwonder.com"
```

---

## 9. Deployment Topology & Cloud Hosting

```mermaid
graph LR
    subgraph CDN_Edge ["Edge Delivery"]
        VercelEdge["Vercel Edge Network (Global CDN)"]
        NextApp["Next.js SSR & Static Assets"]
    end

    subgraph Compute ["Application Compute"]
        RenderAPI["Node.js + Express Container (Render / Railway / AWS ECS)"]
        CronWorker["Background Cron Worker (Scheduled Dispatch Batches)"]
    end

    subgraph ManagedData ["Managed Cloud Services"]
        AtlasDB[("MongoDB Atlas M10+ (Automated Backups & Replica Sets)")]
        CloudinaryMedia[("Cloudinary Media CDN (WebP/AVIF Transcoding)")]
        RazorpayGateway[("Razorpay Indian Payment Core")]
    end

    VercelEdge --> NextApp
    NextApp -->|REST API Calls| RenderAPI
    RenderAPI --> AtlasDB
    RenderAPI --> CloudinaryMedia
    RenderAPI --> RazorpayGateway
    CronWorker --> AtlasDB
```

- **Frontend Hosting:** Vercel (Native Next.js support, edge caching, zero-config SSR).
- **Backend Hosting:** Containerized Node.js service on Render / Railway or AWS ECS.
- **Database:** MongoDB Atlas (M10 cluster with replica set high availability and daily automated snapshots).
- **Media CDN:** Cloudinary or AWS S3 + CloudFront with on-the-fly WebP compression.

---

## 10. Technical Decisions & Mentor Review Flags

| Architecture Decision | Proposed Choice | Rationale & Mentor Sign-off Checkpoint |
| :--- | :--- | :--- |
| **Monorepo Structure** | `frontend/` + `backend/` | Single Git repository simplifies shared TypeScript interfaces and coordinated PR reviews. |
| **API Architecture** | RESTful `/api/v1` | Mature, predictable standard ideal for e-commerce workflows; simpler than GraphQL for internship scope. |
| **State Management** | Zustand + React Query | Minimal boilerplate for client cart state; React Query handles server-state caching and deduplication. |
| **Image Hosting** | Cloudinary / AWS S3 | Dedicated CDN offloads image storage and delivers automatic WebP resizing for optimal LCP. |
| **Payment Gateway** | Razorpay Sandbox | Standard for Indian D2C brands (UPI, Cards, Wallets). **Mentor Sign-off:** Live credentials & KYC onboarding. |
| **Subscription Mandates**| Dual-Mode Support | Supports upfront prepaid bundles initially; recurring mandate API ready pending mentor confirmation. |

---

## 11. Acceptance Criteria for Phase 4

| Domain | Verification Criteria | Status |
| :--- | :--- | :---: |
| **System Topology** | Frontend, Backend, MongoDB, and Razorpay interactions fully documented with sequence flows. | Verified |
| **Project Structure** | Monorepo folder hierarchy with module breakdown documented. | Verified |
| **Data Architecture** | Complete Mongoose schemas, relationships, indexes, and soft-delete safeguards specified. | Verified |
| **API Contract** | Standardized response envelope and full RESTful endpoint inventory cataloged. | Verified |
| **Security & RBAC** | Bcrypt hashing, HttpOnly JWTs, IDOR defense, and role permission guards documented. | Verified |
| **Payment Gateway** | Razorpay order creation, client modal, HMAC verification, and webhook replay protection detailed. | Verified |
| **Subscription Engine**| Bi-monthly scheduler and customer self-service state machine codified. | Verified |
| **Deployment Blueprint**| Vercel, Node compute, MongoDB Atlas, and environment secret separation defined. | Verified |

---

## 12. Phase 4 Conclusion & Transition to Phase 5

With **Phase 4 (Technical Architecture)** formally completed:
👉 **Next Phase: Phase 5 of 8 – Detailed Business Logic and Security Requirements**  
In Phase 5, we will define the exact mathematical and algorithmic business rules for pricing, discounts, tiered shipping, tax calculations, ACID inventory reservation algorithms, order state transitions, and comprehensive data protection policies.
