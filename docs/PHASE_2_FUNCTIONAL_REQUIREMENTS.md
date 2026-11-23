# Phase 2: Complete Functional Requirements Specification (FRS)
## Detailed Page, Feature, User Action & Expected System Response Blueprint

**Project:** Montessori & Wooden Toys E-Commerce & Subscription Platform  
**Phase:** 2 of 8 (Functional Scope & System Behaviors)  
**Status:** Approved & Formally Documented  
**Target:** Implementation-Ready Engineering & Design Specification  

---

## 1. Project Context & Functional Scope

The goal of Phase 2 is to eliminate all engineering ambiguity by cataloging **every major feature, page, user action, and expected system response**. Antigravity and the engineering team will build directly against this specification.

### 1.1 Scope Boundaries & Mentor Review Checkpoints
> [!IMPORTANT]
> The following operational integrations are scoped initially in **test/sandbox mode** and remain subject to **Mentor & Business Owner Approval**:
> 1. **Payment Gateway:** Razorpay Indian payment gateway configured initially in **Test Mode** (UPI, Cards, NetBanking, Wallets). Live KYC, merchant onboarding, and international payment support require mentor sign-off.
> 2. **Subscription Cadence:** Default model configured as a **bi-monthly (every 2 months)** developmental kit dispatch. Final billing frequency and automated mandate renewals (e.g., Razorpay Subscriptions API) will be finalized post-mentor consultation.
> 3. **Shipping & Logistics:** Domestic Indian pincode shipping matrix with weight-based tiering initially; international shipping remains disabled until carrier contracts are established.
> 4. **Third-Party Notifications:** Notification dispatch abstraction layer supporting transactional Email (Resend / SendGrid), SMS, and optional WhatsApp business notifications once accounts are provisioned.

---

## 2. Customer Website Structure (19 Pages)

```mermaid
graph TD
    subgraph Discovery ["Discovery & Brand"]
        Home["Home (/)"]
        Shop["Shop Catalog (/shop)"]
        Categories["Categories Hub (/categories)"]
        AgeGroups["Age Navigator (/age-groups)"]
        Search["Search Results (/search)"]
        About["About Us (/about)"]
        Contact["Contact Us (/contact)"]
        FAQ["FAQ (/faq)"]
        Policies["Policies (/policies/*)"]
    end

    subgraph Commerce ["Product & Purchasing"]
        Product["Product Details (/product/:slug)"]
        Wishlist["Wishlist (/wishlist)"]
        Cart["Cart (/cart)"]
        Checkout["Checkout (/checkout)"]
        Success["Order Success (/order-success/:id)"]
    end

    subgraph Subscriptions ["Subscription Lifecycle"]
        Subs["Subscriptions Hub (/subscriptions)"]
        SubDetail["Plan Details (/subscriptions/:id)"]
        MySubs["My Subscriptions (/account/subscriptions)"]
    end

    subgraph Account ["Customer Self-Service"]
        MyAccount["Account Profile (/account)"]
        MyOrders["Order History (/account/orders)"]
        OrderDetail["Order Details (/account/orders/:id)"]
    end

    Home --> Shop
    Home --> Categories
    Home --> AgeGroups
    Home --> Subscriptions
    Shop --> Product
    Product --> Cart
    Product --> Wishlist
    Cart --> Checkout
    Checkout --> Success
    Subscriptions --> SubDetail
    SubDetail --> Checkout
    MyAccount --> MyOrders
    MyOrders --> OrderDetail
    MyAccount --> MySubs
```

---

## 3. Page-by-Page User Actions & Expected System Responses

### 3.1 Home Page (`/`)
| Component / Area | User Action (Trigger) | Input / Condition | Expected System Response |
| :--- | :--- | :--- | :--- |
| **Global Header** | Clicks Navigation Link (`Shop`, `Subscriptions`, `About`) | Mouse click or keyboard Enter | System routes to target page without page refresh (client-side routing); active nav indicator highlights target. |
| **Global Header** | Types in Search Bar | Character input (`length >= 2`) | Debounces 250ms, queries `/api/search/preview?q=...`, opens dropdown overlay showing top 5 matching toys with thumbnail, price, and "View all results" link. |
| **Global Header** | Presses Enter in Search Bar | Non-empty string | Routes user to `/search?q={query}` and renders full search results. |
| **Global Header** | Clicks Cart Icon | Cart has 0 or more items | Slides open the Cart Drawer from the right; displays real-time item count badge and subtotal; traps focus within drawer. |
| **Hero Banner** | Clicks "Shop Montessori Toys" CTA | Mouse click | Smoothly routes user to `/shop` with default "Featured" sort. |
| **Hero Banner** | Clicks "Explore Subscription Kits" CTA | Mouse click | Routes user to `/subscriptions` anchoring directly at the Plan Comparison section. |
| **Shop by Age Section** | Clicks Age Card (e.g., "1–2 Years") | Mouse click on age card | Routes to `/shop?age=1-2y`; catalog pre-filters to show only toys suitable for 12–24 months old. |
| **Shop by Category Section** | Clicks Category Card (e.g., "Puzzles") | Mouse click on category card | Routes to `/shop?category=puzzles`; catalog pre-filters to toys categorized under puzzles. |
| **Bestsellers Carousel** | Clicks Product Card | Mouse click anywhere on card | Routes to `/product/:slug` of the clicked toy. |
| **Bestsellers Carousel** | Clicks "Quick Add" button | Product is in stock | Calls `POST /api/cart/items`; adds 1 unit to cart; triggers slide-out Cart Drawer with confirmation checkmark. |
| **Bestsellers Carousel** | Clicks "Quick Add" button | Product is out of stock | Button is disabled; shows "Out of Stock" pill; prevents cart insertion. |
| **Newsletter Section** | Enters valid email and clicks "Subscribe" | Valid RFC 5322 email string | Submits email via `POST /api/newsletter`; persists subscriber in DB; displays success toast "Thanks for subscribing! Check your inbox for 10% off"; clears input. |
| **Newsletter Section** | Enters invalid email format | String missing `@` or domain | Prevents submission; displays inline error: "Please enter a valid email address". |

---

### 3.2 Product Catalog (`/shop`)
| Component / Area | User Action (Trigger) | Input / Condition | Expected System Response |
| :--- | :--- | :--- | :--- |
| **Age Filter Sidebar** | Selects Age Checkbox (e.g., `0–12m`, `3–5y`) | Checkbox toggled | Updates URL parameters (`?age=0-12m,3-5y`); sends asynchronous fetch to API; replaces product grid with filtered results; updates result count header. |
| **Category Filter** | Selects Category (e.g., `Sensory Toys`) | Category pill clicked | URL updates with `?category=sensory-toys`; grid refreshes instantly; breadcrumb updates to show active filter. |
| **Price Slider** | Drags price range handles | Min and max values | Updates range values in real time; debounces 300ms before querying API; renders products within the specified price bracket. |
| **In-Stock Toggle** | Toggles "In Stock Only" switch | Switch active (`true`) | Excludes products with `inventory_count <= 0`; updates grid with available inventory. |
| **Sort Dropdown** | Selects Sort Option | `Price: Low to High`, `Newest`, `Popularity` | Re-orders product records server-side; persists active sort in query params (`?sort=price_asc`); smoothly transitions product list. |
| **Clear All Filters** | Clicks "Clear Filters" button | Active filters present | Resets all checkboxes, sliders, and query params; restores default catalog view (`/shop`). |
| **Product Card** | Clicks Wishlist Heart Icon | User logged in, item not in wishlist | Adds product ID to user's wishlist in DB; fills heart icon with solid terracotta color; triggers micro-toast "Saved to Wishlist". |
| **Product Card** | Clicks Wishlist Heart Icon | User logged in, item in wishlist | Removes product from wishlist in DB; resets heart to outline icon; displays "Removed from Wishlist". |
| **Product Card** | Clicks Wishlist Heart Icon | Guest user (not logged in) | Stores item ID in browser `localStorage`; displays toast inviting user to log in to sync wishlist across devices. |
| **Pagination** | Clicks Page Number or "Load More" | Page > 1 | Fetches next batch of 12/24 items; smoothly scrolls window to top of product grid (or appends items if infinite scroll); updates active page indicator. |

---

### 3.3 Product Details Page (`/product/:slug`)
| Component / Area | User Action (Trigger) | Input / Condition | Expected System Response |
| :--- | :--- | :--- | :--- |
| **Image Gallery** | Clicks thumbnail image | Mouse click or swipe on mobile | Replaces active hero image in main viewer; updates selected thumbnail border highlight. |
| **Image Gallery** | Hovers over hero image (Desktop) | Mouse move | Renders high-resolution zoom magnifier lens showing intricate wooden grain and non-toxic paint finish. |
| **Quantity Stepper** | Clicks `+` button | `quantity < stock_count` and `< 10` | Increments quantity counter by 1. |
| **Quantity Stepper** | Clicks `+` button | `quantity >= stock_count` | Disables `+` button; displays warning: "Only {stock_count} units available". |
| **Quantity Stepper** | Clicks `-` button | `quantity > 1` | Decrements quantity counter by 1. |
| **Quantity Stepper** | Clicks `-` button | `quantity == 1` | Disables `-` button (minimum order unit is 1). |
| **Add to Cart** | Clicks "Add to Cart" button | Product in stock, quantity valid | Issues `POST /api/cart/items`; adds item and quantity to session/DB cart; opens Cart Drawer showing added item with subtotal. |
| **Buy Now** | Clicks "Buy Now" button | Product in stock | Adds item directly to cart and immediately navigates user to `/checkout`. |
| **Out of Stock State** | Views out of stock product | `stock_count == 0` | "Add to Cart" replaced by "Out of Stock"; displays email capture input: "Notify me when back in stock". |
| **Back-in-Stock Alert** | Submits email in notify form | Valid email | Creates record in `inventory_notifications` table; shows confirmation message: "We'll email you the moment this item returns." |
| **Specification Accordions** | Clicks "Materials & Care" or "Safety" | Mouse click on header | Expands accordion tab displaying non-toxic vegetable dye certification, solid neem/beechwood origin, BIS certification details. |
| **Customer Review Submission** | Submits star rating, review text, photo | Logged-in verified buyer | Submits payload to `POST /api/reviews`; saves review with `status = PENDING_MODERATION`; shows message: "Thank you! Your review is pending approval." |

---

### 3.4 Shopping Cart (`/cart` and Slide-over Drawer)
| Component / Area | User Action (Trigger) | Input / Condition | Expected System Response |
| :--- | :--- | :--- | :--- |
| **Quantity Control** | Clicks `+` or `-` on cart item | Valid stock limits | Debounces 300ms, calls `PATCH /api/cart/items/:id`; server recalculates line total, cart subtotal, shipping tier, and tax; UI updates figures without full page reload. |
| **Item Removal** | Clicks "Remove" trash icon | Line item selected | Displays confirmation toast or removes item immediately; recalculates order total; shows "Item removed. [Undo]" banner for 5 seconds. |
| **Free Shipping Bar** | Quantity adjusted | Subtotal changes | Progress bar dynamically updates: shows percentage towards ₹999 free-shipping threshold (e.g., "Add ₹250 more for Free Shipping!"). Once reached, shows "🎉 You unlocked Free Shipping!". |
| **Coupon Code Input** | Enters promo code and clicks "Apply" | Code is valid (e.g., `WOODEN10`), subtotal meets minimum | Server validates coupon rules; applies discount amount/percentage; displays green success badge: "-₹150 (WOODEN10 Applied)"; recalculates final total. |
| **Coupon Code Input** | Enters invalid / expired promo code | Code not found or expired | Displays red error: "Coupon code is invalid or has expired"; total remains unchanged. |
| **Proceed to Checkout** | Clicks "Proceed to Checkout" | Cart is not empty, all items in stock | Validates inventory levels server-side; transitions user to `/checkout`. |
| **Proceed to Checkout** | Clicks "Proceed to Checkout" | An item became out of stock | Highlights out-of-stock item in red; displays warning: "{Product} is no longer available. Please remove it to proceed"; disables checkout button until resolved. |

---

### 3.5 Checkout & Payment Flow (`/checkout`)
| Step / Area | User Action (Trigger) | Input / Condition | Expected System Response |
| :--- | :--- | :--- | :--- |
| **Step 1: Contact Info** | Enters Email / Phone number | Valid format | Checks if customer account exists; if yes, prompts optional password sign-in to load saved addresses; if guest, proceeds to Step 2. |
| **Step 2: Shipping Address** | Enters 6-digit Indian Pincode | Numeric 6 digits (e.g., `560001`) | Triggers automated lookup via pincode directory; auto-populates City (Bangalore) and State (Karnataka); moves focus to Street Address. |
| **Step 2: Shipping Address** | Enters invalid/incomplete address | Missing fields or malformed pincode | Renders inline field errors in red; blocks progression to Step 3. |
| **Step 2: Shipping Address** | Clicks "Save Address for Future Orders" | Logged-in customer | Persists address in user's saved address book (`addresses` table). |
| **Step 3: Shipping Selection** | Selects Standard vs Express Delivery | Radio button toggle | Updates shipping fee in Order Summary panel (Standard: ₹0/₹70; Express: ₹150); recalculates total order amount authoritatively on server. |
| **Step 4: Place Order & Pay** | Clicks "Proceed to Payment" | All checkout fields validated | 1. Calls `POST /api/checkout/create-order`.<br>2. Backend locks stock rows, calculates final total in paise.<br>3. Creates order in DB with status `PENDING_PAYMENT`.<br>4. Calls Razorpay API to generate `razorpay_order_id`.<br>5. Returns `order_id`, `amount`, and Razorpay public key to frontend.<br>6. Frontend instantiates and opens Razorpay Standard Checkout modal. |
| **Razorpay Modal** | Customer selects UPI / Card / NetBanking | Valid payment authorization | Razorpay executes transaction; triggers callback with `razorpay_payment_id`, `razorpay_order_id`, and `razorpay_signature`. |
| **Payment Verification** | Client submits Razorpay signature payload | Callback received | 1. Frontend sends payload to `POST /api/checkout/verify-payment`.<br>2. Backend computes HMAC SHA-256 using Razorpay Secret Key.<br>3. If valid: Order status changes to `CONFIRMED`; inventory is decremented; cart is cleared; confirmation email/SMS is queued; user redirected to `/order-success/:id`. |
| **Payment Failure** | Payment rejected, timeout, or modal dismissed | Payment failed | Modal closes; order remains `PENDING_PAYMENT`; user stays on checkout screen with banner: "Payment could not be completed. Your cart has been saved. Please retry"; logs failure in payment logs. |

---

### 3.6 Order Success Page (`/order-success/:id`)
| Component / Area | User Action (Trigger) | Input / Condition | Expected System Response |
| :--- | :--- | :--- | :--- |
| **Order Confirmation Card** | Page Loads | Valid order ID in URL matching customer session | Displays verified checkmark, unique Order ID (e.g., `#SPROUT-98124`), customer shipping address, payment method summary, and estimated delivery dates. |
| **Download Invoice** | Clicks "Download Tax Invoice (PDF)" | Mouse click | Invokes `GET /api/orders/:id/invoice`; streams generated PDF invoice containing company GSTIN, itemized HSN codes, and tax breakdown. |
| **Track Order Link** | Clicks "View Order in Account" | Logged-in customer | Routes directly to `/account/orders/:id`. |
| **Continue Shopping** | Clicks "Continue Shopping" | Mouse click | Routes to `/shop`. |

---

### 3.7 Subscriptions Hub & Details (`/subscriptions`, `/subscriptions/:id`)
| Component / Area | User Action (Trigger) | Input / Condition | Expected System Response |
| :--- | :--- | :--- | :--- |
| **Age Stage Selector** | Inputs child's birth date or age | Selects age (e.g., 8 months old) | Highlights the corresponding recommended kit (e.g., "The Explorer Kit: 0–12 Months") and auto-scrolls to the kit details. |
| **Plan Card** | Clicks "Explore Box Contents" | Mouse click | Opens curriculum modal showing the 5–6 developmental toys included in the upcoming box, developmental milestones supported, and play guides. |
| **Plan Card** | Selects Billing Cycle | Radio button: "Bi-Monthly (Pay as you go: ₹2,499/box)" vs "Annual Prepaid (6 boxes: ₹13,499 - Save 10%)" | Updates pricing display and savings badge accordingly. |
| **Subscribe CTA** | Clicks "Subscribe Now" | User not logged in | Opens auth modal prompting quick registration/login, then seamlessly resumes subscription checkout. |
| **Subscribe CTA** | Clicks "Subscribe Now" | User logged in | Creates pending subscription record; opens Razorpay recurring checkout modal (or upfront payment); on success, activates plan and routes to `/account/subscriptions`. |

---

### 3.8 Customer Account & Self-Service (`/account/*`)
| Page / Tab | User Action (Trigger) | Input / Condition | Expected System Response |
| :--- | :--- | :--- | :--- |
| **Login / Register** | Submits registration form | Name, email, password (`>= 8` chars) | Hashes password with bcrypt; creates user in DB with role `CUSTOMER`; issues secure `HttpOnly` JWT cookie; redirects to intended page. |
| **Login / Register** | Submits login form with wrong password | Incorrect credentials | Displays error: "Invalid email or password"; enforces rate limit (max 5 failed attempts per 15 minutes). |
| **Password Reset** | Submits "Forgot Password" form | Registered email | Generates cryptographic token with 1-hour expiry; sends password reset link to user's email; shows "Password reset link sent". |
| **Profile Tab** | Updates Name / Phone number | Valid inputs | Calls `PUT /api/account/profile`; updates record; shows success notification "Profile updated successfully". |
| **Addresses Tab** | Adds new address | Complete address form | Saves address to DB; displays address card with "Set as Default" and "Delete" options. |
| **Orders Tab** | Clicks specific order card | Order exists | Expands full order view: items purchased, unit prices, fulfillment tracker (`Order Placed` → `Processing` → `Shipped` → `Delivered`), carrier tracking number. |
| **Subscriptions Tab** | Clicks "Skip Next Box" | Active subscription, > 7 days before dispatch date | Prompts confirmation; updates `next_dispatch_date` by +60 days; updates status badge to "Next Box Skipped (Delivering on {Date})". |
| **Subscriptions Tab** | Clicks "Pause Subscription" | Active subscription | Sets status to `PAUSED`; suspends automated billing; shows banner: "Subscription is paused. You can resume anytime". |
| **Subscriptions Tab** | Clicks "Cancel Subscription" | Subscription active or paused | Opens cancellation modal asking for reason (e.g., child outgrew, financial, other); marks subscription `CANCELLED`; sends cancellation confirmation email. |
| **Wishlist Tab** | Clicks "Move to Cart" on saved item | Item in stock | Removes item from wishlist table, adds item to cart table; opens Cart Drawer showing added item. |

---

## 4. Admin Dashboard Module & System Responses (13 Modules)

The `/admin` portal is restricted strictly to authenticated users with roles `SUPER_ADMIN`, `ADMIN`, or `STAFF`.

```mermaid
graph TD
    Admin[/admin Entrance] --> Guard{Authenticated & Role >= STAFF?}
    Guard -->|No| Redir[Redirect to /login with 403 Alert]
    Guard -->|Yes| Layout[Admin Dashboard Layout]

    Layout --> M1[1. Analytics Overview]
    Layout --> M2[2. Product Catalog CRUD]
    Layout --> M3[3. Category & Taxonomy]
    Layout --> M4[4. Real-time Inventory]
    Layout --> M5[5. Order Processing & Tracking]
    Layout --> M6[6. Customer Directory]
    Layout --> M7[7. Payment Gateway Logs]
    Layout --> M8[8. Subscription Management]
    Layout --> M9[9. Coupons & Discounts]
    Layout --> M10[10. Review Moderation]
    Layout --> M11[11. Financial Reports & Export]
    Layout --> M12[12. Staff & RBAC Permissions]
    Layout --> M13[13. Store & Gateway Settings]
```

### 4.1 Admin Action & System Response Catalog

| Admin Module | Admin Action (Trigger) | Required Inputs | Expected System Response & Backend Safeguards |
| :--- | :--- | :--- | :--- |
| **1. Analytics Dashboard** | Page loads or date filter changed | Date range (Today, 7D, 30D, Year) | Queries aggregated revenue, order count, AOV, active subscriptions, and low stock count; renders interactive charts and alert cards. |
| **2. Product Management** | Clicks "Add New Product" | Title, Price, MRP, Categories, Age bracket, Dimensions, Materials, Safety tags, Images | Validates payload with Zod schema; uploads images to object storage; generates unique SEO slug; persists product in DB; invalidates catalog cache. |
| **2. Product Management** | Clicks "Delete Product" | Product ID selected | **Soft-Delete Guardrail:** Sets `is_deleted = true` and `status = archived`. Database record is **never hard-deleted**, preserving historical orders and invoices. |
| **3. Category Management** | Creates/reorders category | Name, description, image, parent category | Inserts category, updates category slug, updates storefront navigation taxonomy. |
| **4. Inventory Management** | Inline adjusts stock count | Product SKU, new quantity integer | Updates `inventory_count` in DB; records change in `inventory_audit_log` with admin user ID and timestamp; if `< 5`, triggers low-stock badge. |
| **5. Order Fulfillment** | Updates order status to `SHIPPED` | Order ID, Courier Partner (e.g., Blue Dart), Tracking Number | Updates order record; creates status history event; triggers automated customer email and SMS with direct tracking link. |
| **5. Order Fulfillment** | Initiates Order Refund | Order ID, refund reason, amount | Calls Razorpay Refund API (`razorpay.payments.refund`); verifies gateway refund response; sets order to `REFUNDED`; adjusts inventory if items restocked. |
| **6. Customer Directory** | Views customer profile | Customer ID | Displays total lifetime spend, total orders, saved addresses, active subscriptions, and account registration date. |
| **7. Payment Logs** | Searches transaction | Razorpay Payment ID or Order ID | Fetches raw payment log: gateway timestamp, payment method (UPI/Card), fee deduction, net payout, and verification HMAC status. |
| **8. Subscriptions** | Views upcoming shipment batch | Current month cycle | Lists all subscribers due for next bi-monthly box dispatch; generates bulk pick-list and printable packing slips. |
| **9. Coupons** | Creates coupon code | Code (`MONTESSORI15`), discount type (%), value (15), min spend (₹1,500), expiry date | Validates uniqueness; saves coupon; validates coupon usage limits during customer checkouts. |
| **10. Review Moderation** | Clicks "Approve" or "Reject" | Review ID | Updates review status to `APPROVED` (publicly visible on PDP) or `REJECTED` (hidden from storefront). |
| **11. Reports & Export** | Clicks "Export Sales to CSV" | Date range, order status filter | Streams server-generated CSV containing order IDs, customer names, HSN codes, taxable values, CGST, SGST, and net amounts. |
| **12. Staff Management** | Invites new staff member | Email, full name, assigned role (`STAFF` or `ADMIN`) | Restricted to `SUPER_ADMIN`; generates secure invitation token; emails invite link; assigns permission boundaries. |
| **13. Store Settings** | Updates shipping rules / Razorpay keys | Free shipping threshold, test/live mode API keys | Persists configuration in encrypted system settings table; updates runtime payment configuration. |

---

## 5. Role-Based Access Control (RBAC) Permissions Matrix

| Admin Permission / API Endpoint | Super Admin | Store Admin | Operations Staff | Customer (Storefront) |
| :--- | :---: | :---: | :---: | :---: |
| Access Storefront & Make Purchases | Yes | Yes | Yes | Yes |
| Access Admin Panel (`/admin/*`) | Yes | Yes | Yes | **Blocked (403 Forbidden)** |
| View Orders & Update Shipping Status | Yes | Yes | Yes | Blocked |
| Adjust Stock Counts | Yes | Yes | Yes | Blocked |
| Create, Edit, or Archive Products | Yes | Yes | Blocked | Blocked |
| Manage Categories & Taxonomies | Yes | Yes | Blocked | Blocked |
| Create & Manage Coupon Codes | Yes | Yes | Blocked | Blocked |
| Moderate Customer Reviews | Yes | Yes | Blocked | Blocked |
| View Customer Directory & Payment Logs | Yes | Yes | Blocked | Blocked |
| Execute Order Refunds via Gateway | Yes | Yes | Blocked | Blocked |
| Manage Staff Accounts & Assign Roles | Yes | Blocked | Blocked | Blocked |
| Modify Payment Keys & Gateway Config | Yes | Blocked | Blocked | Blocked |
| Access Immutable System Audit Logs | Yes | Blocked | Blocked | Blocked |

---

## 6. End-to-End System Workflows & User Journeys

### Journey A: One-Time Toy Purchase

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Web as Storefront
    participant API as Backend Server
    participant DB as Postgres DB
    participant PG as Razorpay Gateway

    Customer->>Web: Browses /shop, selects "Montessori Geometric Stacker"
    Web->>API: GET /api/products/montessori-stacker
    API->>DB: Query product specifications & real-time inventory
    DB-->>API: Stock: 8, Price: ₹1,499
    API-->>Web: Render PDP with gallery & specifications
    Customer->>Web: Selects Quantity = 1 & clicks "Add to Cart"
    Web->>API: POST /api/cart/items (productId, qty: 1)
    API-->>Web: Cart updated (Subtotal: ₹1,499, Free Shipping unlocked)
    Web-->>Customer: Open Cart Drawer with order summary
    Customer->>Web: Clicks "Proceed to Checkout"
    Customer->>Web: Enters Delivery Address (Pincode: 560001, Bangalore)
    Customer->>Web: Clicks "Pay with Razorpay"
    Web->>API: POST /api/checkout/create-order
    API->>DB: Verify stock available & calculate authoritative total in paise
    API->>PG: Call razorpay.orders.create({ amount: 149900, currency: "INR" })
    PG-->>API: Return razorpay_order_id: "order_Kz8912..."
    API->>DB: Insert Order (Status: PENDING_PAYMENT)
    API-->>Web: Return order metadata & razorpay_order_id
    Web->>PG: Launch Razorpay Standard Checkout Modal
    Customer->>PG: Completes payment via UPI / Card
    PG-->>Web: Return { razorpay_payment_id, razorpay_order_id, razorpay_signature }
    Web->>API: POST /api/checkout/verify-payment
    API->>API: Verify cryptographic HMAC SHA-256 signature
    API->>DB: Begin Transaction: Update Order (Status: CONFIRMED), Decrement Stock (8 -> 7)
    API->>DB: Commit Transaction
    API->>API: Queue order confirmation email & SMS
    API-->>Web: Return 200 OK (Verification Success)
    Web->>Customer: Route to /order-success/:id with printable invoice
```

### Journey B: Developmental Subscription Sign-Up
1. **Discovery:** Parent visits `/subscriptions` and reviews the age-tailored Montessori play kits.
2. **Age Matching:** Parent inputs child’s birthdate (14 months old). System computes milestone and highlights "The Toddler Innovator Kit (1–2 Years)".
3. **Plan Configuration:** Parent chooses the default Bi-Monthly delivery plan (1 box every 2 months at ₹2,499/box).
4. **Checkout:** Parent enters shipping address and creates a user account.
5. **Mandate Authorization:** System launches Razorpay checkout for the first box charge + e-mandate registration.
6. **System Activation:**
   - Database creates a subscription record with `status: ACTIVE` and sets `next_box_date = Today + 60 days`.
   - Initial fulfillment order is generated in the Admin Orders queue.
   - Welcome packet and digital developmental play guide are emailed to the parent.
7. **Self-Service Management:** Parent logs in to `/account/subscriptions` anytime to preview next box contents, change shipping address, skip a box, or pause deliveries.

### Journey C: Store Staff Order Fulfillment
1. **Order Discovery:** Store staff logs into `/admin` and filters the Orders table by `Status = CONFIRMED`.
2. **Pick & Pack:** Staff opens Order `#SPROUT-98124`, prints the packing slip, retrieves the wooden toys, checks for quality and child-safe finishing, and packages the box.
3. **Shipping Manifest:** Staff enters courier details (Courier: "Blue Dart", Tracking Number: `BD7718290IN`) and clicks **Mark as Shipped**.
4. **State Transition:** System updates order status to `SHIPPED`, stores the tracking number, and logs the action in the audit ledger.
5. **Customer Dispatch Alert:** Automated background worker sends an email and SMS to the customer with the tracking number and direct tracking URL.

---

## 7. System-Wide Quality Attributes & Non-Functional Controls

```mermaid
graph LR
    subgraph Security ["Security & Auth"]
        Bcrypt["Bcrypt Hashing (Factor 12)"]
        HttpOnly["HttpOnly Secure JWTs"]
        CSRF["CORS & CSRF Defense"]
        Zod["Strict Zod Validation"]
    end
    subgraph Integrity ["Financial Precision"]
        ServerPrice["Server-Authoritative Pricing"]
        ACID["Database Row Locking (ACID)"]
        HMAC["Razorpay HMAC Signature Check"]
        SoftDel["Soft-Delete Protection"]
    end
    subgraph UX_Speed ["Performance & Accessibility"]
        WebP["Modern WebP/AVIF Images"]
        SSR["Server-Side Rendering (Next.js)"]
        WCAG["WCAG 2.1 AA Compliance"]
        Schema["Schema.org Product JSON-LD"]
    end
```

1. **Security & Authentication:**
   - Password hashing via `bcrypt` (work factor 12).
   - Sessions secured via `HttpOnly`, `SameSite=Strict`, TLS-enforced cookies.
   - API endpoints enforce role checks (`SUPER_ADMIN`, `ADMIN`, `STAFF`, `CUSTOMER`) and object ownership (`order.user_id === req.user.id`).
2. **Financial Precision & Anti-Tampering:**
   - Total prices, shipping rates, and discounts are **authoritatively calculated server-side**. Client-submitted totals are ignored.
   - Stock decrements occur within ACID database transactions using row-level locking (`SELECT ... FOR UPDATE`) to prevent overselling.
   - Payment webhooks and callbacks require HMAC SHA-256 cryptographic verification.
3. **Performance & SEO:**
   - Sub-1.5s Largest Contentful Paint (LCP) performance target.
   - Automatic WebP/AVIF image compression with responsive srcset generation.
   - Search-engine ready with dynamic OpenGraph meta tags, canonical URLs, and `Schema.org/Product` JSON-LD microdata.
4. **Accessibility (a11y):**
   - Built to WCAG 2.1 AA guidelines: minimum 4.5:1 color contrast ratio, visible focus states, full keyboard navigability, and descriptive ARIA labels.

---

## 8. Functional Acceptance Criteria Matrix

| Domain | Feature | Pass Condition |
| :--- | :--- | :--- |
| **Authentication** | Customer Registration | User enters name, valid email, and strong password → account created, welcome email queued, session cookie set. |
| **Authentication** | Access Control | Customer role visiting `/admin` is rejected with `403 Forbidden` and redirected to login. |
| **Catalog** | Faceted Filtering | Selecting "Age: 1–2y" and "Category: Puzzles" filters catalog items immediately without full page reload. |
| **Search** | Real-time Search | Searching toy keywords returns relevant products in < 300ms; empty state displays recommended categories. |
| **Cart** | Price Integrity | Modifying quantities dynamically updates line items, subtotal, and free shipping progress; client price tampering is rejected. |
| **Checkout** | Pincode Lookup | Entering a valid 6-digit Indian pincode auto-populates City and State fields. |
| **Payments** | Gateway Verification | Razorpay signature HMAC matches server calculation → order marked `CONFIRMED`, stock decremented, invoice generated. |
| **Subscriptions** | Plan Activation | Parent selects bi-monthly plan, completes checkout → subscription created with active status and next dispatch in 60 days. |
| **Subscriptions** | Skip Box Feature | Parent clicks "Skip Next Box" > 7 days prior to billing → next delivery date increments by 60 days without charge. |
| **Admin** | Safe Product Archival | Admin deletes product → product is hidden from storefront (`is_deleted=true`), but historical order lines remain intact. |
| **Admin** | Order Dispatch | Staff inputs tracking ID and marks `SHIPPED` → order status updates, automated tracking notification dispatched. |
| **Responsive UI** | Device Scalability | Storefront, cart drawer, and checkout render cleanly on mobile (375px), tablet (768px), and desktop (1440px). |

---

## 9. Phase 2 Deliverable Summary & Readiness for Phase 3

### Phase 2 Sign-off Checklist
- [x] All 19 customer-facing pages structured and mapped.
- [x] Every user action and expected system response specified.
- [x] Product catalog, search, and PDP controls defined.
- [x] Shopping cart and server-side pricing recalculation formalized.
- [x] Multi-step single page checkout and Razorpay payment lifecycle documented.
- [x] Bi-monthly Montessori subscription kit mechanics and customer self-service detailed.
- [x] 13 Admin Dashboard modules and RBAC permissions codified.
- [x] Critical data integrity rules (soft-delete, ACID transactions, HMAC validation) enforced.
- [x] Mentor review flags documented (Razorpay test mode, recurring billing model, courier partner).

### Transition to Phase 3
👉 **Next Phase: Phase 3 of 8 – Page-by-Page UI/UX Specification**  
In Phase 3, we will define the wireframes, component layouts, UI hierarchy, visual design tokens (colors, typography, spacing), form inputs, interactive states, and mobile responsive behaviors for every page.
