# Eneba-Style Search Results Layout (React + TailwindCSS) — Replication Guidelines

Goal: replicate the screenshot’s layout as closely as possible using **React 18 + TailwindCSS 3** (TypeScript preferred). This guide focuses on **structure, spacing, grid, and card anatomy** so the UI “reads” identical.

---

## 1) Page Shell

### Background + Canvas
- Use a **solid deep purple** background for the entire page (no gradient).
- Content sits in a centered container with generous top padding.
- Recommended base:
  - `bg-[#4114A4]` (tweak slightly by eye to match)
  - `max-w-6xl mx-auto px-6 pt-10 pb-10`

### Vertical Rhythm
- Order:
  1. Header (brand + search + controls)
  2. Results label (`Results found: X`)
  3. Product grid
- Suggested spacing:
  - Header → label: `mt-6`
  - Label → grid: `mt-4`

---

## 2) Header Layout (Brand + Search + Right Controls)

### Header Row: 3 zones
- Use a single row with:
  1) Left: brand
  2) Center: search input (dominant)
  3) Right: locale/currency + icons + avatar

**Layout**
- Wrapper: `flex items-center justify-between`
- Left: `flex items-center gap-3`
- Center: `flex-1 flex justify-center`
- Right: `flex items-center gap-6`

### Brand
- White wordmark, visually heavy.
- Typical:
  - `text-white font-semibold text-3xl tracking-tight`
- Keep logo icon + text aligned:
  - `flex items-center gap-3`

### Search Input
- Dominant, fixed width on desktop:
  - `w-[560px]` (acceptable range: 520–620)
- Height:
  - `h-14`
- Shape:
  - `rounded-md` (not pill)
- Border:
  - `border border-white/25`
- Background:
  - `bg-transparent`
- Text:
  - `text-white placeholder-white/70`
- Padding:
  - `pl-12 pr-12`
- Icons:
  - Left magnifier: absolute `left-4 top-1/2 -translate-y-1/2`
  - Right clear (X): absolute `right-4 top-1/2 -translate-y-1/2`

**Focus**
- Keep subtle, not neon:
  - `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30`

### Right Controls
- Locale text:
  - `text-sm text-white/80`
- Icons:
  - `w-5 h-5 text-white/90`
- Avatar:
  - `w-8 h-8 rounded-full border border-white/20`

---

## 3) Results Label

- Left-aligned under the header.
- Small + muted:
  - `text-sm text-white/80`
- Keep aligned with grid container.

---

## 4) Product Grid

### Columns
- Desktop: 4 columns.
- Responsive:
  - `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`
- Spacing:
  - `gap-x-6 gap-y-8` (or `gap-6` if you want tighter)

---

## 5) Product Card Anatomy (Match Screenshot)

### Card Container
- Background: darker purple than the page.
  - e.g. `bg-[#24184B]` or a consistent `bg-white/5`
- Border: brighter purple outline, visible.
  - e.g. `border-2 border-[#5B2BCE]` (tweak by eye)
- Radius:
  - `rounded-md` (subtle)
- Must clip contents:
  - `overflow-hidden`

---

### A) Cover Image Block
- Large image dominates the card top.
- Use a stable aspect ratio:
  - `aspect-[3/4]` (fallback: `aspect-[2/3]` if you need taller)
- Image fill:
  - `w-full h-full object-cover`

#### Cashback Badge (bottom-left overlay)
- Absolute position: `left-3 bottom-3`
- Pill styling:
  - `rounded-full px-3 py-1`
  - `bg-teal-300` (or similar teal)
- Text:
  - `text-[11px] font-bold tracking-wide text-[#053B3B]`

---

### B) Platform Strip (thin row under image)
- Height: ~28–32px feel.
- Background: translucent dark overlay:
  - `bg-black/35`
- Layout:
  - `flex items-center justify-center gap-2`
- Text:
  - `text-xs text-white/80`

---

### C) Details Block (title + region tag)
- Padding:
  - `p-4`
- Stack:
  - `space-y-3`

#### Title
- White, compact, max 2 lines:
  - `text-sm font-semibold text-white line-clamp-2`

#### Region Tag (GLOBAL/EUROPE)
- Uppercase + green:
  - `text-xs font-bold tracking-widest text-emerald-400`

---

### D) Pricing Block
Use a 3-line structure:
1) “From €xx.xx -yy%” (small, muted, with strike + discount)
2) Big price
3) Cashback line

#### From row
- Base:
  - `text-xs text-white/70`
- Old price:
  - `line-through text-white/40`
- Discount:
  - `text-emerald-400 font-bold`

#### Big price
- Strong emphasis:
  - `text-2xl font-extrabold text-white leading-none`

#### Cashback line
- Green + compact:
  - `text-xs text-emerald-400 font-semibold`

---

### E) Footer Row (wishlist count)
- Bottom row: icon + number, left aligned.
- Style:
  - `flex items-center gap-2 text-white/70 text-xs`
- Use an outlined heart icon to match.

---

## 6) Layout Tokens (Consistency Rules)

Use consistent tokens everywhere (Tailwind classes or theme variables):

- Page background: `bg-[#4114A4]`
- Card background: `bg-[#24184B]` (or a single consistent alternative)
- Card border: `border-[#5B2BCE]`
- Muted text: `text-white/70`
- Secondary muted: `text-white/50`
- Accent green: `text-emerald-400`
- Badge teal: `bg-teal-300`

Avoid mixing multiple purples/greens unless necessary—small variations break “identical” feel.

---

## 7) Responsiveness (Keep Visual Identity)

- Desktop: header stays in one row; search stays fixed width.
- Mobile/tablet:
  - Header stacks: search becomes `w-full` and drops below brand row.
  - Right controls remain accessible (top row or second row right-aligned).
- Grid:
  - 4 → 2 → 1 columns
- Card internals should NOT change spacing—only width changes.

---

## 8) Suggested Component Breakdown (Maintainable Replication)

- `Header`
  - `Brand`
  - `SearchInput`
  - `TopControls`
- `ResultsMeta`
- `ProductGrid`
  - `ProductCard`
    - `CoverWithBadge`
    - `PlatformStrip`
    - `CardDetails`
    - `PriceBlock`
    - `CardFooter`

Keep “reusable components” minimal; extract only if repeated across screens.

---

## 9) Quality Gates (Replication Checklist)

- No console warnings/errors.
- Matches spacing and alignment at:
  - 320px, 768px, 1024px, 1440px
- Keyboard usable:
  - Search focus visible
  - Icons focusable if interactive
- Deterministic UI states exist:
  - Loading / empty / error / success (even if mocked)

---

## 10) Implementation Notes (Practical Details)

- Use `line-clamp-2` for titles; ensure Tailwind line-clamp plugin is enabled if needed.
- Use `aspect-[3/4]` for cover; if unsupported, emulate with fixed height per breakpoint.
- Prefer `container` alignment: header, results label, and grid must share the same horizontal padding.

---
