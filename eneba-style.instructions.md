# Eneba-Style Search Results Layout (React + TailwindCSS) — Replication Guidelines

Goal: replicate the screenshot’s layout as closely as possible using **React 18 + TailwindCSS 3** (TypeScript). This guide reflects the actual conventions used in this project: Tailwind theme tokens, current component structure, and pragmatic class choices.

---

## 1) Page Shell

### Background + Canvas
- Use a solid deep purple background: `bg-eneba-purple`.
- Content sits in a centered container with generous top padding.
- Recommended base:
  - `bg-eneba-purple`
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
- Desktop: single row layout with all zones visible
- Mobile/tablet: stacked layout with search below brand
  1) Left: brand with gradient logomark
  2) Center: search input (dominant, full-width on mobile)
  3) Right: locale/currency + icons + avatar

**Layout**
- Wrapper: `flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-4`
- Left: `flex items-center gap-2.5 text-white`
- Center: stacked on mobile, aligned with language button: `order-2 w-full md:order-none md:flex md:items-center md:gap-3`
- Right: `flex items-center gap-4 text-white order-3`

### Brand
- Use the provided logo asset `enebalogo.svg`.
- Image sizing: `h-14 w-auto shrink-0`.
- Container: `flex items-center gap-2.5 text-white`.

### Search Input
- Responsive width:
  - Mobile: `w-full`
  - Tablet/desktop: `md:max-w-sm lg:max-w-md` (keeps it compact and centered in header)
- Height:
  - `h-12`
- Shape:
  - `rounded-md`
- Border:
  - `border-2 border-white/50`
- Background:
  - `bg-transparent`
- Text:
  - `text-white placeholder-white/50`
  - Placeholder: "split fiction"
- Padding:
  - `pl-12 pr-12`
- Icons:
  - Left magnifier: `absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/60`
  - Right clear (X): `absolute right-3 top-1/2 -translate-y-1/2` (visible only when input has value)
- Focus state:
  - `focus-visible:outline-none focus-visible:border-white/70 transition-all`

**Language Button**
- Sits to the right of the input on larger screens.
- Styling: `flex items-center gap-2 px-3 py-1.5 rounded-sm hover:bg-white/10 transition-colors whitespace-nowrap`.
- Text: `text-sm text-white/90 font-medium`.

**Clear Button**
- Type: `button` with `onClick` handler
- Styling:
  - `p-1 rounded-md text-white/60 hover:text-white hover:bg-white/10 focus-visible:outline-none`
- Action: clears search input and triggers callback

### Right Controls
- Icon buttons (Wishlist, Cart):
  - `p-2 rounded-md text-white/80 hover:text-white hover:bg-white/10 transition-all`
  - SVG size: `w-6 h-6`
  - `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30`
- Avatar:
  - `w-9 h-9 rounded-full`
  - `bg-gradient-to-br from-purple-400 via-pink-400 to-orange-300`
  - Centered letter (e.g., "U") in white.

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
  - `gap-6` (tight, consistent)

---

## 5) Product Card Anatomy (Match Screenshot)

### Card Container
- Background: darker purple than the page.
  - `bg-eneba-card`
- Border: brighter purple outline, visible.
  - `border-2 border-eneba-border`
- Radius:
  - `rounded-md` (subtle)
- Flexbox layout:
  - `flex flex-col` (ensures content fills space, footer stays at bottom)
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
- Absolute position: `absolute left-0 bottom-11`
- Rectangular shape (no rounded edges)
- Position: overlay on image above platform strip
- Styling:
  - `px-3 py-1 bg-teal-300 flex items-center gap-2`
- Text:
  - `text-[11px] font-bold tracking-wide text-[#053B3B] uppercase`
- Label: "CASHBACK" with currency icon
- Note: Actual cashback amount shown in pricing block below

---

### B) Platform Strip (overlay on image)
- Position: overlay on image bottom
- Absolute position: `absolute inset-x-0 bottom-0`
- Height: ~32px
- Background: translucent dark overlay:
  - `bg-black/35`
- Layout:
  - `h-8 flex items-center justify-center gap-2 px-3`
- Text:
  - `text-xs text-white/80`

---

### C) Details Block (title + region tag)
- Padding:
  - `p-4`
- Stack:
  - `space-y-3 flex-1` (flex-1 pushes footer to bottom)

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
- Format: `Cashback: €1.50` (calculated amount in currency)
- Calculation: `final_price * (cashback_percent / 100)`

---

### E) Footer Row (wishlist count)
- Bottom row: icon + number, left aligned.
- Style:
  - `flex items-center gap-2 text-white/70 text-xs pt-2`
- Heart icon: outlined, `w-4 h-4`
- Count formatting: use `toLocaleString()` for readable numbers

---

## 6) Theme Tokens (Consistency Rules)

Use the Tailwind theme tokens defined in `tailwind.config.ts`:

- Page background: `bg-eneba-purple`
- Card background: `bg-eneba-card`
- Card border: `border-eneba-border`
- Muted text: `text-white/70`
- Secondary muted: `text-white/50`
- Accent green: `text-emerald-400`
- Badge teal: `bg-teal-300`

Avoid introducing new purples/greens—stick to the configured palette.

---

## 7) Responsiveness (Keep Visual Identity)

- Desktop: header stays in one row; search stays compact (`md:max-w-sm lg:max-w-md`).
- Mobile/tablet:
  - Header stacks: search becomes `w-full` and drops below brand row.
  - Right controls remain accessible (top row or second row right-aligned).
- Grid:
  - 4 → 2 → 1 columns
- Card internals should NOT change spacing—only width changes.

---

## 8) Suggested Component Breakdown (Maintainable Replication)

- `Header`
  - `Brand` (logo image)
  - `SearchInput` (with clear and language button)
  - `TopControls` (wishlist, cart, avatar)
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

- **Line clamp**: Use `line-clamp-2` for titles; `@tailwindcss/line-clamp` is enabled in `tailwind.config.ts`.
- **Aspect ratio**: Use `aspect-[3/4]` for cover image; Tailwind 3+ supports this natively.
- **Container alignment**: Header, results label, and grid must share the same horizontal padding (`px-6`).
- **Platform overlay**: Positioned absolutely on image with `inset-x-0 bottom-0` to span full width at bottom.
- **Cashback overlay**: Positioned absolutely above platform using `bottom-11` to create gap; flush left with `left-0`.
- **Cashback amount**: Calculate as `final_price * (cashback_percent / 100)` and format with `toLocaleString` or `toFixed(2)` for currency.
- **Search placeholder**: "split fiction".
- **Mobile header**: Use flex order classes (`order-*`) to keep brand first, search second, controls third.

---
