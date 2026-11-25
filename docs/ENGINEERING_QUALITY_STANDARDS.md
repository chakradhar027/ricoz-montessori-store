# Engineering Quality Charter & Production Standards
## Ricoz Innovation Internship — Montessori Wooden Toys D2C Platform

**Document:** Engineering Quality Charter  
**Version:** 1.0  
**Status:** Approved & Enforced Across All Internship Tasks  
**Target:** Senior Developer Evaluation & Production Readiness  

---

## 1. Core Mandate: Eliminating "AI / Template" Tropes

This project must not read or behave like a generic AI-generated template, bootcamp assignment, or college prototype. It is treated as an **enterprise-grade, commercial software product** evaluated by senior engineers and hiring managers.

```
+---------------------------------------------------------------------------------------------------+
| AI / TEMPLATE TROPE (PROHIBITED)              | PRODUCTION-GRADE STANDARD (ENFORCED)              |
+---------------------------------------------------------------------------------------------------+
| ❌ Random multi-colored emoji bullets (🌿🎨🛡️) | ✅ Monochromatic, curated SVG line icons (Lucide) |
| ❌ Loud gradient blobs & neon drop-shadows    | ✅ Flat, tactile warm alabaster & linen surfaces  |
| ❌ "Dead" buttons that do nothing or alert()   | ✅ Every visible interactive element is functional|
| ❌ Unbounded cards with inconsistent heights  | ✅ Strict modular grid & aspect-ratio containers  |
| ❌ Hardcoded mockups with no state management  | ✅ Reactive state machines with local persistence |
| ❌ Missing error, loading, and disabled states| ✅ 5 mandatory states for every interactive view  |
| ❌ Unstyled keyboard focus outlines           | ✅ WCAG 2.1 AA accessible focus-visible rings     |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. The 12 Mandatory Engineering Standards

### Standard 1: Consistent & Distinctive Visual Identity
- **Design System Tokens:** Strict adherence to the natural palette:
  - Canvas: Warm Cream (`#FAF7F0`)
  - Accent / Primary Action: Sage Green (`#748B70`, hover `#5E725A`)
  - Secondary Accent: Natural Beige (`#E9DFC9`)
  - Typography: Deep Charcoal (`#292D29`, 11.2:1 contrast ratio)
  - Promotional Accent: Terracotta (`#D97757`)
- **Restraint Over Excess:** Zero arbitrary gradients. Visual depth is created using subtle 1px dividers (`#E7E2D8`), gentle borders, and soft elevation shadows (`0 2px 8px rgba(41, 45, 41, 0.04)`).

### Standard 2: Anti-AI Layout Discipline
- No repetitive, generic card spam without clear information hierarchy.
- Product cards must have consistent heights, clamped typography, structured metadata (Age, Category, Price, MRP, Rating), and actionable primary triggers.
- Editorial whitespace: Minimum $16\text{px}$–$32\text{px}$ component padding, avoiding claustrophobic template layouts.

### Standard 3: Strict Typography & Iconography
- Headings: `Playfair Display` (Serif, warm editorial tone, weights 600 & 700).
- Body & UI: `DM Sans` (Clean geometric sans-serif, weights 400, 500, 700).
- Eyebrows & Tags: Uppercase, tracking-widest (`tracking-wider`), $10\text{px}$–$11\text{px}$ with medium or bold weight.
- Iconography: Uniform stroke width ($1.5\text{px}$ or $1.75\text{px}$) from Lucide React, colored contextually. No emojis in structural UI components.

### Standard 4: 100% Functional Interactivity (Zero Fake Controls)
- Every button, dropdown, search input, filter toggle, tab, and stepper must execute a real state change.
- Placeholders must never pretend to submit; if a future feature is simulated for demonstration (such as checkout without live credit card processing), it must explicitly provide immediate, contextual user feedback and state progression.

### Standard 5: Comprehensive State Machine Handling
Every data-driven page or component must handle:
1. **Loading State:** Content-matched skeleton pulses (no layout shift).
2. **Success State:** Contextual toast alerts or state confirmation pills.
3. **Empty State:** Illustrated empty states with clear recovery actions (e.g., "Clear all filters", "Explore wooden toys").
4. **Error State:** Descriptive, actionable messages with recovery triggers.
5. **Disabled State:** Visual reduction ($40\%$ opacity, `cursor-not-allowed`) with tooltip explanation when bounds are met.

### Standard 6: True Responsive Fluidity (Mobile-First)
- Breakpoints: Mobile ($< 768\text{px}$), Tablet ($768\text{px}$–$1023\text{px}$), Desktop ($\ge 1024\text{px}$).
- Mobile interfaces must not merely be scaled-down desktop pages:
  - Mobile bottom navigation dock for thumb-reach access.
  - Full-screen slide-over drawer for mobile catalog filtering.
  - Touch targets strictly $\ge 44\text{px} \times 44\text{px}$.
  - Zero horizontal overflow under any viewport width down to $320\text{px}$.

### Standard 7: Accessibility & Keyboard Navigation (WCAG 2.1 AA)
- Visible, high-contrast keyboard focus indicators (`focus-visible:ring-2 focus-visible:ring-sage-500 focus-visible:outline-none`).
- Semantic HTML tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`.
- Interactive elements possess proper `aria-label`, `aria-expanded`, and `aria-controls` bindings.

### Standard 8: Modular Architecture & Separation of Concerns
- Clear folder hierarchy:
  - `app/`: Routing and page composition.
  - `components/`: Pure, reusable atomic presentation components.
  - `context/`: State machines and storage synchronization.
  - `data/`: Strongly-typed domain datasets.
  - `types/`: Compile-time TypeScript interfaces.
  - `config/`: Centralized business constants.
- No business logic mixed indiscriminately into presentation JSX.

### Standard 9: Backend Security & Defensive Data Flow (Phases 5–8)
- Server-authoritative calculations: The client cart is strictly a display mirror; backend services recalculate unit prices, discounts, and taxes directly from database records.
- ACID transactions with row-level locks on stock decrement to eliminate overselling race conditions.
- Cryptographic verification of all external webhooks (Razorpay HMAC-SHA256).
- Strict Zod schema sanitization on every API endpoint.

### Standard 10: User Workflow Testing
- Features must be verified through complete end-to-end user journeys:
  - Filter by age & category $\to$ View details $\to$ Adjust quantity $\to$ Add to cart $\to$ Slide drawer $\to$ Apply promo $\to$ Checkout.
  - Not merely verifying if the HTML renders without throwing errors.

### Standard 11: Dependency Discipline & Performance
- Zero redundant or bloated npm packages. Keep bundle sizes lean.
- Images rendered via optimized responsive containers with WebP/AVIF support.
- Sub-1.5s Largest Contentful Paint (LCP) performance target.

### Standard 12: Rigorous Engineering Documentation
- Every architectural decision, schema design, and API contract must be recorded in version-controlled documentation in `docs/` and tracked in project Git commits.

---

## 3. Immediate Codebase Alignment Checklist

To bring our existing storefront into 100% compliance with this charter:

1. [x] **Remove Emojis in Structural Features:** Replace emojis in Homepage value proposition cards with crisp, monochromatic Lucide SVG icons (`Trees`, `ShieldCheck`, `Award`, `Sparkles`).
2. [x] **Upgrade Account View to Full Tab Interactivity:** In `app/account/page.tsx`, replace static placeholder buttons with active state management toggling between **Order History**, **Profile Settings**, **Delivery Addresses**, and **Security**.
3. [x] **Enhance Keyboard Accessibility:** Add uniform `focus-visible:ring-2 focus-visible:ring-sage-500` to all product cards, buttons, quantity steppers, and inputs.
4. [x] **Refine Surface Visuals:** Remove gradient background bands on the homepage hero in favor of clean, solid warm cream surfaces with subtle 1px dividers.
