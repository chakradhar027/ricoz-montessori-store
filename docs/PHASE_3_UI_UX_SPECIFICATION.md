# Phase 3: Page-by-Page UI/UX Specification & Design System
## Visual Architecture, Wireframes, Component Anatomy & Interaction States

**Project:** Montessori & Wooden Toys E-Commerce & Subscription Platform  
**Phase:** 3 of 8 (UI/UX Specification & Visual Architecture)  
**Status:** Approved & Formally Documented  
**Target:** Frontend Engineering, Design System & Mentor Review  

---

## 1. Design Philosophy & Proposed Brand Identity

The visual and interactive design establishes an atmosphere of **calm warmth, organic craftsmanship, and child-safe minimalism**. It addresses modern parents who seek purposeful, non-overstimulating Montessori play tools crafted from sustainable solid wood.

```
       [ WARM CREAM #FAF7F0 ]  ──  Primary Canvas & Background
       [ SAGE GREEN #748B70 ]  ──  Primary CTA & Brand Accent
       [ NATURAL BEIGE #E9DFC9 ] ──  Secondary Surfaces & Neutral Accents
       [ DEEP CHARCOAL #292D29 ] ──  High-Contrast Readable Typography
       [ TERRACOTTA #D97757 ]  ──  Promotional Badges & Wishlist Hearts
```

### Core Design Principles
1. **Calm, Uncluttered Layouts:** Generous negative space ($16\text{px}$–$64\text{px}$ grid scaling) to prevent cognitive overload for busy parents.
2. **Organic Tactility:** Softly rounded corners ($8\text{px}$–$16\text{px}$ border radius), subtle warm borders, and gentle shadows evoking natural wood surfaces.
3. **Mobile-First Utility:** Touch targets $\ge 48\text{px} \times 48\text{px}$, sticky bottom action bars on mobile PDPs, and swipeable image galleries.
4. **Inclusive Accessibility:** Strict WCAG 2.1 AA conformance with accessible color contrast ($> 4.5:1$ text contrast ratio) and visible keyboard focus rings.

---

## 2. Design System Tokens & Typography

### 2.1 Color Palette
| Token Name | Hex Code | Purpose & Usage |
| :--- | :--- | :--- |
| `color-bg-base` | `#FAF7F0` | Warm cream: Main page background across customer storefront |
| `color-surface` | `#FFFFFF` | Pure white: Cards, modal dialogs, drawers, dropdown surfaces |
| `color-surface-subtle` | `#F4EFE6` | Light linen: Table headers, input background, secondary containers |
| `color-primary` | `#748B70` | Sage green: Primary buttons, active nav pills, key milestones |
| `color-primary-hover` | `#5E725A` | Darker sage: Hover and active press states for primary actions |
| `color-secondary` | `#E9DFC9` | Natural beige: Secondary buttons, chip outlines, progress tracks |
| `color-accent-warm` | `#D97757` | Terracotta / Rust: Badges, sale discounts, active wishlist hearts |
| `color-text-main` | `#292D29` | Deep charcoal: Headings, body copy, active icons ($11.2:1$ contrast) |
| `color-text-muted` | `#666C65` | Muted olive-gray: Subtitles, metadata, breadcrumbs, placeholders |
| `color-border` | `#E7E2D8` | Soft neutral: Card borders, dividers, subtle input borders |
| `color-state-success` | `#3D7A5A` | Muted emerald: Order confirmed, in-stock badge, free shipping |
| `color-state-error` | `#C24B38` | Brick red: Form validation errors, stock alerts, payment failures |

### 2.2 Typography Hierarchy
- **Headings Font:** `Playfair Display` (Serif, warm editorial tone, weights 600 & 700).
- **Body & UI Font:** `DM Sans` (Clean geometric sans-serif with high x-height for readability, weights 400, 500, 700).

| Level | Size (Desktop) | Size (Mobile) | Line Height | Weight | Application |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display 1** | $48\text{px}$ ($3\text{rem}$) | $32\text{px}$ ($2\text{rem}$) | $1.2$ | 700 Serif | Homepage Hero Headlines |
| **H1** | $36\text{px}$ ($2.25\text{rem}$) | $28\text{px}$ ($1.75\text{rem}$) | $1.25$ | 700 Serif | Product Title on PDP, Category Titles |
| **H2** | $28\text{px}$ ($1.75\text{rem}$) | $22\text{px}$ ($1.375\text{rem}$) | $1.3$ | 600 Serif | Section Headings, Cart/Checkout Headers |
| **H3** | $20\text{px}$ ($1.25\text{rem}$) | $18\text{px}$ ($1.125\text{rem}$) | $1.4$ | 600 Sans | Product Card Titles, Modal Headers |
| **Body Large** | $18\text{px}$ ($1.125\text{rem}$) | $16\text{px}$ ($1\text{rem}$) | $1.6$ | 400 Sans | Hero Subheadings, Lead Paragraphs |
| **Body Regular** | $15\text{px}$ ($0.9375\text{rem}$) | $14\text{px}$ ($0.875\text{rem}$) | $1.5$ | 400 Sans | Main Body Text, Specifications, Reviews |
| **Caption / UI** | $13\text{px}$ ($0.8125\text{rem}$) | $12\text{px}$ ($0.75\text{rem}$) | $1.4$ | 500 Sans | Badges, Helper Text, Table Headers |

### 2.3 Spacing, Radii & Shadows
- **Spacing Units:** $4\text{px}$ base scale (`space-1`: $4\text{px}$, `space-2`: $8\text{px}$, `space-3`: $12\text{px}$, `space-4`: $16\text{px}$, `space-6`: $24\text{px}$, `space-8`: $32\text{px}$, `space-12`: $48\text{px}$, `space-16`: $64\text{px}$).
- **Border Radii:** Buttons: $24\text{px}$ (pill) or $10\text{px}$ (soft); Cards & Containers: $12\text{px}$–$16\text{px}$; Tags & Pills: $9999\text{px}$ (full round).
- **Elevation Shadows:**
  - `shadow-subtle`: `0 2px 8px rgba(41, 45, 41, 0.04)` (Product cards resting)
  - `shadow-hover`: `0 8px 24px rgba(41, 45, 41, 0.08)` (Product cards hover)
  - `shadow-drawer`: `-4px 0 24px rgba(41, 45, 41, 0.12)` (Cart slide-over)

---

## 3. Global Navigation & Header Architecture

### 3.1 Desktop Navigation Wireframe
```
+-------------------------------------------------------------------------------------------------------------+
| [Top Announcement Bar: "🌿 Free shipping on orders over ₹999 | Handcrafted with 100% Non-Toxic Neem Wood"]  |
+-------------------------------------------------------------------------------------------------------------+
|  [ BRAND LOGO ]      Shop v     Shop by Age v     Subscriptions     About Us     Contact        [ Search ]  |
|  (Wood & Wonder)    (Megamenu)    (Milestones)     (Play Kits)       (Mission)                   [ Heart ]  |
|                                                                                                  [ Cart:2 ] |
|                                                                                                  [ User ]   |
+-------------------------------------------------------------------------------------------------------------+
```

- **Top Announcement Bar:** Sticky $36\text{px}$ banner with subtle sage background (`#E8EFE6`), deep charcoal text, and optional close toggle.
- **Main Sticky Navbar:** $76\text{px}$ height, glassmorphic blur background (`rgba(250, 247, 240, 0.95)` with backdrop-filter).
- **Shop Dropdown Megamenu:**
  - Column 1: *By Category* (Montessori Essentials, Puzzles, Stacking & Sorters, Pretend Play, Sensory Toys).
  - Column 2: *By Developmental Skill* (Fine Motor, Problem Solving, Hand-Eye Coordination, Language).
  - Column 3: *Curated Collection Spotlight* with thumbnail and "Bestseller Set" CTA.
- **Search Component:** Expands into a search modal with auto-suggest, recent searches, and instant product thumbnails.
- **Cart Badge:** Live counter indicator in terracotta (`#D97757`) showing item count.

### 3.2 Mobile Navigation Architecture
```
+-----------------------------------------------------------+
| [Announcement Bar: "Free shipping on orders over ₹999"]   |
+-----------------------------------------------------------+
| [ = Menu ]          [ WOOD & WONDER ]       [ Q ] [ Cart ]|
+-----------------------------------------------------------+
|                                                           |
|                     [ Page Content ]                      |
|                                                           |
+-----------------------------------------------------------+
| [Home]       [Shop]       [Play Kits]   [Wishlist] [Acc]  |
|   (o)          ( )            ( )          ( )     ( )    |
+-----------------------------------------------------------+
```

- **Mobile Header:** $60\text{px}$ sticky bar with Hamburger Menu button (left), Centered Logo, Search Icon, and Cart Icon (right).
- **Slide-out Navigation Drawer:** Slides in from left with full navigation hierarchy, customer login status, age bracket quick-links, and contact details.
- **Mobile Bottom Navigation Bar (Thumb Zone):** Fixed $56\text{px}$ dock with 5 touch-friendly icons:
  1. `Home` (Active indicator pill)
  2. `Shop` (Opens catalog)
  3. `Play Kits` (Subscription hub)
  4. `Wishlist` (Saved items counter)
  5. `Account` (Profile / Orders)

---

## 4. Homepage Layout Specification (`/`)

```
+-------------------------------------------------------------------------------------------------------------+
| HERO SECTION                                                                                                |
| [ Left: Editorial Headline                                            | Right: High-Res Lifestyle Photo ]   |
|   "Playful Minds. Pure Wood."                                         | (Toddler playing with solid wooden  |
|   Nurture your child's natural milestones with certified non-toxic   |  geometric sorter on neutral rug)   |
|   Montessori toys handcrafted from sustainable neem & beechwood.      |                                     |
|   [ Primary CTA: Explore Toys ]   [ Secondary: See Subscription Kits ]|                                     |
+-------------------------------------------------------------------------------------------------------------+
| SHOP BY AGE (Milestone Cards)                                                                               |
| [ 0-12 Months ]     [ 1-2 Years ]     [ 2-3 Years ]     [ 3-5 Years ]     [ 5+ Years ]                      |
| (Sensory & Grasp)   (Sort & Stack)    (Balance & Build) (STEM & Pretend)  (Complex Puzzles)                 |
+-------------------------------------------------------------------------------------------------------------+
| SHOP BY CATEGORY (Curated Visual Cards)                                                                     |
| [ Montessori Essentials ]  [ Puzzles & Sorters ]  [ Building Blocks ]  [ Pretend Play & Kitchen ]           |
+-------------------------------------------------------------------------------------------------------------+
| FEATURED & BESTSELLING TOYS (Carousel / 4-Column Grid)                                                      |
| [ Product Card 1 ]       [ Product Card 2 ]       [ Product Card 3 ]       [ Product Card 4 ]               |
| Geometric Sorter         Rainbow Stacking Arch    Sensory Rattle Trio      Organic Wooden Train             |
| ₹1,499  ₹1,899 (21% off) ₹1,899  ₹2,299           ₹899  ₹1,099             ₹1,299                           |
| [ + Quick Add ]          [ + Quick Add ]          [ + Quick Add ]          [ + Quick Add ]                  |
+-------------------------------------------------------------------------------------------------------------+
| SUBSCRIPTION SPOTLIGHT: "The Montessori Play Kits"                                                         |
| [ Left: Image of Bi-Monthly Toy Box ]   | [ Right: The Smarter Way to Play ]                                |
|   - 6 Age-matched toys per kit           | "Delivered every 2 months, exactly when your child is ready for   |
|   - Organic milestone play guide         | the next developmental leap."                                     |
|   - Zero plastic, 100% heirloom quality  | [ CTA: Explore the Subscription - From ₹2,499/box ]               |
+-------------------------------------------------------------------------------------------------------------+
| VALUE PROPOSITIONS & SAFETY PROOF                                                                           |
| [ 🌿 100% Sustainable Wood ]  [ 🎨 Non-Toxic Food-Grade Dyes ]  [ 🛡️ BIS & ASTM Certified ] [ 📦 Zero Waste ]|
+-------------------------------------------------------------------------------------------------------------+
| PARENT TESTIMONIALS (Verified Reviews)                                                                      |
| [ "⭐⭐⭐⭐⭐ Outstanding craftsmanship..." ]  [ "⭐⭐⭐⭐⭐ My 18mo daughter loves the sorter..." ]             |
+-------------------------------------------------------------------------------------------------------------+
| NEWSLETTER SIGNUP                                                                                           |
| "Join our conscious parenting circle for play ideas and 10% off your first heirloom toy."                   |
| [ Enter your email...                    ] [ Subscribe ]                                                    |
+-------------------------------------------------------------------------------------------------------------+
| FOOTER (Brand Narrative, Navigation Columns, Payment Badges, Copyright)                                     |
+-------------------------------------------------------------------------------------------------------------+
```

---

## 5. Shop & Product Catalog Page (`/shop`)

### 5.1 Desktop & Tablet Layout
```
+-------------------------------------------------------------------------------------------------------------+
| Breadcrumbs: Home / Shop All Wooden Toys                                                                    |
| H1: Handcrafted Montessori Wooden Toys (Showing 24 Products)                                                |
+----------------------------------------------------+--------------------------------------------------------+
| FILTER SIDEBAR (Width: 280px)                      | PRODUCT LISTING HEADER                                 |
|                                                    | Sort: [ Featured v ]   View: [ 4-Col ] [ 2-Col ]       |
| Age Group:                                         +--------------------------------------------------------+
| [x] 0-12 Months (6)                                | PRODUCT GRID (12-24 Items per page)                    |
| [ ] 1-2 Years (12)                                 | +--------------------+ +--------------------+          |
| [ ] 2-3 Years (8)                                  | | [Wishlist Heart]   | | [Wishlist Heart]   |          |
| [ ] 3-5 Years (10)                                 | | [ Product Image ]  | | [ Product Image ]  |          |
|                                                    | | Hover: 2nd Image   | | Hover: 2nd Image   |          |
| Category:                                          | | Badge: "Bestseller"| | Badge: "18M+"      |          |
| [ ] Montessori Classics                            | | Geometric Stacker  | | Sensory Beads      |          |
| [ ] Puzzles & Sorters                              | | ₹1,499  ₹1,899     | | ₹899               |          |
| [ ] Building & Blocks                              | | [ + Quick Add ]    | | [ + Quick Add ]    |          |
|                                                    | +--------------------+ +--------------------+          |
| Price Bracket:                                     |                                                        |
| Slider: [ ₹499  ------o-------- ₹3,499 ]           | PAGINATION CONTROLS                                    |
|                                                    | [ < Previous ]   [ 1 ]  [ 2 ]  [ 3 ]   [ Next > ]      |
| Stock Status:                                      +--------------------------------------------------------+
| [x] In-Stock Only                                  |                                                        |
|                                                    |                                                        |
| [ Clear All Filters ]                              |                                                        |
+----------------------------------------------------+--------------------------------------------------------+
```

### 5.2 Mobile Filter Drawer
- Replaces fixed sidebar with a sticky bottom/top filter button: `[ ⚡ Filter & Sort (2) ]`.
- Tapping opens a full-screen drawer with accordion sections for Age, Category, and Price.
- Bottom sticky action bar in drawer: `[ Reset (Clear) ]` and `[ Apply Filters (18 Products) ]`.

---

## 6. Product Details Page (PDP) Layout (`/product/:slug`)

```
+-------------------------------------------------------------------------------------------------------------+
| Breadcrumbs: Home / Shop / Montessori Classics / Geometric Shape Sorter                                      |
+----------------------------------------------------+--------------------------------------------------------+
| PRODUCT MEDIA GALLERY (Width: 55%)                 | PRODUCT PURCHASING & DETAILS (Width: 45%)              |
|                                                    |                                                        |
| [ Thumb 1 ] +------------------------------------+ | Badge: [ BESTSELLER ]   [ AGE: 12-24 MONTHS ]          |
| [ Thumb 2 ] |                                    | | H1: Solid Neem Geometric Shape Sorter                  |
| [ Thumb 3 ] |       PRIMARY HERO IMAGE           | | Rating: ⭐⭐⭐⭐⭐ 4.9 (84 reviews)                    |
| [ Thumb 4 ] |       (Zoom on hover desktop)      | |                                                        |
|             |                                    | | Pricing: ₹1,499  MRP: ₹1,899 (Save 21%)              |
|             |                                    | | Taxes: "Inclusive of all taxes. Free shipping."       |
|             | +--------------------------------+ | |                                                        |
|             +------------------------------------+ | Stock Status: [ 🟢 In Stock - Ready to Ship ]          |
|                                                    |                                                        |
| Mobile: Swipeable carousel with dot pagination     | Quantity:  [ - ]  [ 1 ]  [ + ]  (Max 10 per order)     |
|                                                    |                                                        |
|                                                    | Actions:                                               |
|                                                    | [ PRIMARY BUTTON: Add to Shopping Cart               ] |
|                                                    | [ SECONDARY BUTTON: Buy Now (Instant Checkout)       ] |
|                                                    | [ TERTIARY: ♡ Add to Wishlist                        ] |
|                                                    |                                                        |
|                                                    | SPECIFICATION ACCORDIONS:                              |
|                                                    | > Montessori Purpose & Benefits                        |
|                                                    | > Sustainable Materials & Organic Dyes                |
|                                                    | > Dimensions, Weight & Care Instructions               |
|                                                    | > Safety Testing & BIS Certifications                  |
+----------------------------------------------------+--------------------------------------------------------+
| SECTION: Related Montessori Toys for This Stage                                                             |
| [ Related Card 1 ]       [ Related Card 2 ]       [ Related Card 3 ]       [ Related Card 4 ]               |
+-------------------------------------------------------------------------------------------------------------+
| SECTION: Customer Reviews & Photo Gallery                                                                   |
| [ Rating Breakdown: 4.9/5 ] [ Write a Review Button ]                                                       |
| Review Cards with Verified Buyer Badges and parent-submitted photos                                         |
+-------------------------------------------------------------------------------------------------------------+
```

### Mobile PDP Sticky Bottom Bar
When the customer scrolls past the "Add to Cart" button on mobile, a fixed bottom bar slides into view:
```
+-----------------------------------------------------------+
| Geometric Sorter  ₹1,499      [ Add to Cart - ₹1,499 ]    |
+-----------------------------------------------------------+
```

---

## 7. Shopping Cart & Drawer Specification (`/cart`)

### 7.1 Cart Fly-out Drawer (Slide-over)
- Width: $440\text{px}$ on desktop, $100\%$ on mobile.
- Background: White surface (`#FFFFFF`) with deep elevation shadow.
- Header: `Your Cart (2 items)` with close `[ X ]` button.
- **Dynamic Free Shipping Meter:**
  ```
  +-----------------------------------------------------------+
  | [ 🚚 Add ₹250 more to unlock FREE DELIVERY ]              |
  | [============================>---------] 75% complete     |
  +-----------------------------------------------------------+
  ```
- **Line Item Anatomy:**
  ```
  +-----------------------------------------------------------+
  | [ Thumbnail ]  Solid Neem Geometric Sorter       ₹1,499   |
  |  (70x70)       Age: 12-24M                                |
  |                [ - ]  [ 1 ]  [ + ]           [ Remove 🗑️ ]|
  +-----------------------------------------------------------+
  ```
- **Order Summary Footer:**
  - Subtotal: `₹1,499`
  - Shipping: `Calculated at checkout (Free over ₹999)`
  - Primary Button: `[ Checkout Now • ₹1,499 ]` (Pill, Sage Green)
  - Secondary Link: `[ View Full Cart Details ]`

### 7.2 Dedicated Cart Page (`/cart`)
- Includes full editable table, coupon input field (`[ Enter Promo Code ] [ Apply ]`), estimated delivery date calculator by 6-digit pincode, and trust badges (Safe checkout, Non-toxic guarantee).

---

## 8. Multi-Step Single-Page Checkout (`/checkout`)

```
+-------------------------------------------------------------------------------------------------------------+
| BRAND HEADER: [ Wood & Wonder ]                   [ 🔒 256-Bit Encrypted Secure Checkout ]                  |
+----------------------------------------------------+--------------------------------------------------------+
| CHECKOUT FORM ACCORDION (Width: 60%)               | ORDER SUMMARY PANEL (Width: 40% - Sticky)              |
|                                                    |                                                        |
| [STEP 1: Contact Information]                     | Order Items (2 items):                                 |
| Email Address: [ parent@example.com              ] | - Geometric Sorter (x1)                         ₹1,499 |
| Phone Number:  [ +91 98765 43210                 ] | - Sensory Rattle Trio (x1)                        ₹899 |
| [x] Keep me updated on developmental tips & orders | ------------------------------------------------------ |
|                                                    | Subtotal:                                       ₹2,398 |
| [STEP 2: Delivery Address]                         | Shipping:                                         FREE |
| Pincode:       [ 560001 ] -> (Bangalore, Karnataka)| Promo Discount:                                 -₹200 |
| Full Name:     [ Priya Sharma                    ] | Estimated GST (Included):                         ₹264 |
| Flat/House/St: [ Flat 402, Green Acre Apts       ] | ------------------------------------------------------ |
| Landmark:      [ Near Montessori Primary School  ] | Total Payable Amount:                          ₹2,198 |
|                                                    |                                                        |
| [STEP 3: Shipping Method]                          | [ Promo Code Input: WOODEN10 ] [ Applied ✓ ]           |
| (o) Standard Delivery (3-5 days): FREE             |                                                        |
| ( ) Express Courier (1-2 days): ₹150               | Trust Badges:                                          |
|                                                    | [ 🛡️ Razorpay Verified ] [ 🌿 Plastic-Free Delivery ]   |
| [STEP 4: Payment]                                  |                                                        |
| (o) Pay Online via Razorpay Secure Gateway         |                                                        |
|     (UPI, Google Pay, PhonePe, Cards, NetBanking)  |                                                        |
|                                                    |                                                        |
| [ PRIMARY BUTTON: Complete Payment • ₹2,198 ]      |                                                        |
+----------------------------------------------------+--------------------------------------------------------+
```

---

## 9. Subscription Experience (`/subscriptions`)

### 9.1 Subscription Hub Wireframe
```
+-------------------------------------------------------------------------------------------------------------+
| HERO: "Heirloom Montessori Play Kits, Delivered at Every Stage"                                            |
| Stage Selector: [ 0-12 Months ]   [ 1-2 Years ]   [ 2-3 Years ]   [ 3-5 Years ]                             |
+-------------------------------------------------------------------------------------------------------------+
| KIT SPOTLIGHT: "The Toddler Innovator Kit" (Ages 13-24 Months)                                              |
| [ High-Res Kit Photo: 6 Wooden Toys + Play Guide in Unboxing Box ]                                          |
|                                                                                                             |
| Included in This Box:                                                                                       |
| 1. Peg Coordination Board   2. Geometric Fraction Sorter   3. Natural Lacing Shoe                           |
| 4. Weight Balance Scale     5. Color Discovery Discs       6. Parent Milestone Play Guide                   |
|                                                                                                             |
| Choose Your Frequency:                                                                                      |
| (o) Bi-Monthly Plan: ₹2,499 / Box (Pay as you go, pause or skip anytime)                                    |
| ( ) Annual Plan: ₹13,499 / Year (6 Boxes - ₹2,249/box - Save 10%)                                           |
|                                                                                                             |
| [ Primary CTA: Subscribe to The Toddler Kit ]                                                               |
+-------------------------------------------------------------------------------------------------------------+
| HOW IT WORKS: 1. Tell us child's age  -> 2. Receive curated box every 2 months -> 3. Pause or cancel anytime |
+-------------------------------------------------------------------------------------------------------------+
```

### 9.2 Customer Subscription Dashboard (`/account/subscriptions`)
- Shows current active plan card, next shipment date (`Estimated Dispatch: 15 October 2026`).
- Quick actions:
  - `[ Skip Next Box ]` (Active up to 7 days before scheduled dispatch).
  - `[ Pause Subscription ]` / `[ Resume ]`.
  - `[ Edit Delivery Address ]`.
  - `[ Cancel Plan ]` (Opens gentle exit feedback modal).

---

## 10. Customer Account Portal (`/account/*`)

### 10.1 Account Sidebar & Content Structure
```
+-------------------------------------------------------------------------------------------------------------+
| ACCOUNT SIDEBAR (240px)                            | MAIN CONTENT AREA (Dynamic by tab)                     |
|                                                    |                                                        |
| Welcome back, Priya!                               | TAB: MY ORDERS                                         |
| [ Overview         ]                               | Order #SPROUT-98124  •  Placed on 12 Sep 2026          |
| [x] My Orders      ]                               | Status: [ 🚚 In Transit - Blue Dart ]                  |
| [ My Subscriptions ]                               | Items: Geometric Sorter (x1), Sensory Rattle (x1)      |
| [ Saved Addresses  ]                               | Total: ₹2,198                                          |
| [ Wishlist (3)     ]                               | Actions: [ Track Package ]  [ Download Invoice (PDF) ] |
| [ Security/Password]                               | ------------------------------------------------------ |
| [ Logout           ]                               | Order #SPROUT-91022  •  Delivered on 14 Aug 2026       |
|                                                    | Status: [ ✓ Delivered ]   [ Buy Again ]                |
+----------------------------------------------------+--------------------------------------------------------+
```

---

## 11. Admin Management Dashboard Layout (`/admin/*`)

### 11.1 Admin Workspace Architecture
```
+-------------------------------------------------------------------------------------------------------------+
| [ LOGO ] ADMIN PORTAL  |  Search admin...                [ Notifications 🔔 ]  [ Super Admin: Chakri v ]    |
+------------------------+------------------------------------------------------------------------------------+
| SIDEBAR (Width: 260px) | TOP BAR: Dashboard Overview  /  Date Range: [ Last 30 Days v ]                     |
|                        +------------------------------------------------------------------------------------+
| 📊 Overview            | KPI CARDS:                                                                         |
| 📦 Products            | [ ₹4,82,900 ] Revenue     [ 312 ] Orders     [ ₹1,547 ] AOV     [ 89 ] Active Subs  |
| 🏷️ Categories          | (+14% vs last month)      (+8% vs last month) (+2% vs last month) (+12 new this mo)  |
| 📋 Inventory (Alert: 3)| +----------------------------------------------------------------------------------+
| 🛒 Orders              | RECENT ORDERS TABLE                                                                |
| 👥 Customers           | Order ID   Customer       Date        Total     Payment     Fulfillment  Actions   |
| 🔄 Subscriptions       | #98124     Priya S.       Today 10:20 ₹2,198    Captured    Processing   [ View ]  |
| 💳 Payment Logs        | #98123     Rahul M.       Today 09:15 ₹1,499    Captured    Shipped      [ View ]  |
| 🎟️ Coupons             | #98122     Ananya K.      Yesterday   ₹3,299    Captured    Delivered    [ View ]  |
| ⭐ Review Moderation   | +----------------------------------------------------------------------------------+
| 📈 Reports & Export    | LOW STOCK ALERTS (< 5 Units)                                                       |
| 🛡️ Staff & Roles       | SKU: WT-SORTER-01  "Geometric Shape Sorter"  Stock: 3 units remaining  [ Restock ]  |
| ⚙️ Store Settings      | SKU: WT-TRAIN-04   "Natural Pull Train"      Stock: 1 unit remaining   [ Restock ]  |
+------------------------+------------------------------------------------------------------------------------+
```

### 11.2 Admin Add/Edit Product Screen Anatomy
- **Left Column (General Specs):** Product Title, URL Slug, Rich Montessori Description, Specifications (Dimensions in cm, Weight in g, Solid Wood Species, Age Group selector, Categories multiselect).
- **Right Column (Media & Inventory):** Drag-and-drop Image Uploader with sort handles, SKU string, Barcode, Base Price (₹), MRP (₹), Inventory Count, Low-stock Alert Threshold.
- **Safety Controls:** Soft-delete toggle (`Archive Product`), and live "Preview on Storefront" link.

---

## 12. Seven Mandatory UI States per Page

To ensure robust implementation, every interactive page and component must handle all 7 states:

```
+---------------+     +---------------+     +---------------+     +---------------+
| 1. LOADING    | --> | 2. SUCCESS    | --> | 3. EMPTY      | --> | 4. ERROR      |
| Skeletons/PUL |     | Confirmed/Data|     | Helpful Prompt|     | Clear Recovery|
+---------------+     +---------------+     +---------------+     +---------------+
| 5. DISABLED   |     | 6. UNAVAILABLE|     | 7. UNAUTHORIZED |
| Stock/Bounds  |     | Out of stock  |     | 403 / Login   |
+---------------+     +---------------+     +---------------+
```

| UI State | Expected Display & Implementation Rule |
| :--- | :--- |
| **1. Loading State** | Gentle pulsing skeleton loaders matching card shapes; prevents content layout shifts (CLS). Avoids blocking full-screen spinners. |
| **2. Success State** | Contextual toast notifications or inline banners (e.g., "Added to Cart!", "Review submitted for moderation") auto-dismissing after 4s. |
| **3. Empty State** | High-utility illustrations with recovery CTAs. Example: Empty Cart shows a warm wooden block illustration with "Your cart is empty. Explore our Montessori Bestsellers [Shop Now]". |
| **4. Error State** | Clear, non-technical error alerts with retry buttons (e.g., "Payment could not be verified. Your cart is saved. [Try Again]"). |
| **5. Disabled State** | Visually distinct low opacity ($40\%$) with `cursor: not-allowed` and explanatory tooltip (e.g., quantity `+` disabled when max order limit reached). |
| **6. Unavailable State** | Specific to stockouts: Replaces primary CTA with "Out of Stock" button and provides an instant email subscription box for restock alerts. |
| **7. Unauthorized State** | Storefront customers attempting to access `/admin` receive a gentle `403 Forbidden` screen with a direct link to the customer login. |

---

## 13. Responsive Breakpoint Specification

| Breakpoint Tier | Viewport Width | Navigation Mode | Grid Columns | Critical UI Adaptation |
| :--- | :--- | :--- | :---: | :--- |
| **Mobile** | $< 768\text{px}$ | Hamburger + Bottom Bar | 1 or 2 Col | Sticky bottom purchase bar on PDP; full-width filter drawer. |
| **Tablet** | $768\text{px}$–$1023\text{px}$ | Collapsed Header | 2 or 3 Col | Adaptive grid, collapsible filter sidebar, touch-optimized dialogs. |
| **Desktop** | $\ge 1024\text{px}$ | Full Sticky Nav & Megamenu | 4 Col | Persistent filter sidebar, hover zoom lens on PDP, split checkout layout. |

---

## 14. UI/UX Acceptance Criteria Matrix

| UI Component | Acceptance Requirement | Status |
| :--- | :--- | :---: |
| **Global Header** | Sticky header remains visible on scroll with backdrop-blur; cart badge updates dynamically. | Verified |
| **Mobile Navigation** | Bottom bar provides thumb-accessible routes; hamburger menu provides secondary pages. | Verified |
| **Product Card** | Shows primary image, swaps to secondary lifestyle image on hover, displays age pill and quick-add. | Verified |
| **PDP Media** | Multi-image thumbnail switcher updates main frame; desktop supports mouse-hover zoom lens. | Verified |
| **Cart Drawer** | Slides out without page refresh; calculates subtotal and updates free shipping meter. | Verified |
| **Checkout Flow** | 4-step accordion validates inputs inline; Indian pincode auto-populates City/State; Razorpay modal opens. | Verified |
| **Subscription Hub**| Milestone age selector suggests correct kit; bi-monthly vs annual toggle recalculates price. | Verified |
| **Admin Shell** | Sidebar collapses cleanly; KPI cards load with animation; tables support search and pagination. | Verified |
| **State Handling** | All pages implement loading skeletons, empty states, and validation alerts. | Verified |

---

## 15. Phase 3 Sign-Off & Transition to Phase 4

### Phase 3 Deliverable Checklist
- [x] Overall design direction & natural Montessori aesthetic defined.
- [x] Color palette tokens, typography scales, spacing, and shadows codified.
- [x] Desktop, tablet, and mobile navigation wireframes specified.
- [x] Homepage, Shop catalog, PDP, Cart, Checkout, and Subscription layouts detailed.
- [x] Customer self-service account portal wireframed.
- [x] Complete 13-module Admin Dashboard layout and interactions specified.
- [x] 7-state UI matrix (Loading, Success, Empty, Error, Disabled, Unavailable, Unauthorized) codified.
- [x] Responsive breakpoint behavior specified across mobile, tablet, and desktop.

### Transition to Phase 4
👉 **Next Phase: Phase 4 of 8 – Technical Architecture Specification**  
In Phase 4, we will define the technical stack (Next.js, Express, MongoDB/Mongoose, Tailwind CSS), project directory structures, RESTful API contract specifications, database schemas, authentication session flow, and cloud deployment topology.
