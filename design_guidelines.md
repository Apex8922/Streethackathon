# StreetBazar Design Guidelines

## Design Approach
**Selected System**: Material Design with Modern SaaS refinements (inspired by Shopify, Square, and Stripe)
**Rationale**: Street vendor platform requires familiar, accessible patterns with emphasis on data clarity, form usability, and straightforward navigation. Material's established patterns ensure ease of learning while modern refinements maintain professional credibility.

## Core Design Principles
1. **Accessibility First**: Large touch targets, clear labels, high contrast
2. **Data Clarity**: Clean tables, readable text, obvious status indicators
3. **Progressive Disclosure**: Show what's needed when it's needed
4. **Vendor Empowerment**: Make complex tasks (inventory management) feel simple

## Color Palette

**Light Mode:**
- Primary: 24 85% 55% (Warm teal - trustworthy, approachable)
- Primary Hover: 24 85% 45%
- Surface: 0 0% 98%
- Background: 0 0% 100%
- Border: 0 0% 90%
- Text Primary: 0 0% 10%
- Text Secondary: 0 0% 45%
- Success: 142 76% 36%
- Warning: 38 92% 50%
- Error: 0 84% 60%

**Dark Mode:**
- Primary: 24 85% 60%
- Primary Hover: 24 85% 70%
- Surface: 0 0% 12%
- Background: 0 0% 8%
- Border: 0 0% 20%
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 65%

## Typography
- **Font Family**: Inter (via Google Fonts) for UI, System for fallback
- **Headings**: font-bold, tracking-tight
  - H1: text-4xl md:text-5xl
  - H2: text-3xl md:text-4xl
  - H3: text-2xl md:text-3xl
- **Body**: font-normal, text-base leading-relaxed
- **Labels**: font-medium text-sm
- **Captions**: text-xs text-muted-foreground

## Layout System
**Spacing Scale**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Component padding: p-4 to p-6
- Section spacing: space-y-6 to space-y-8
- Page margins: px-4 md:px-6 lg:px-8
- Max content width: max-w-7xl for dashboards, max-w-6xl for forms

## Component Library

**Navigation:**
- Persistent sidebar (w-64) with collapsible mobile drawer
- Logo at top, primary nav items with icons, user profile at bottom
- Active state: bg-primary/10 with accent border
- Top bar: breadcrumbs, search, notifications, user menu

**Dashboard Cards:**
- Rounded corners (rounded-lg), subtle shadow (shadow-sm)
- White background in light mode, surface color in dark
- Padding: p-6
- Stats cards: Large numbers (text-3xl font-bold), labels below

**Data Tables:**
- Zebra striping (alternate row backgrounds)
- Sticky headers on scroll
- Row hover state: bg-muted/50
- Action buttons: icon buttons at row end
- Pagination at bottom

**Forms:**
- Clear labels above inputs
- Input padding: px-3 py-2
- Border: border rounded-md
- Focus state: ring-2 ring-primary
- Error state: border-error with text-error message below
- Submit buttons: Primary color, full width on mobile

**Product Cards (Storefront):**
- Card layout with product image (aspect-square)
- Product name (font-semibold), vendor name (text-sm text-muted)
- Price (text-lg font-bold), stock status badge
- "Pre-order" button: primary when in stock, secondary when low

**Buttons:**
- Primary: bg-primary text-white, hover:bg-primary-hover
- Secondary: border border-input, hover:bg-accent
- Icon buttons: p-2 rounded-md
- Height: h-10 (forms), h-9 (tables)

**Status Badges:**
- Rounded-full px-2.5 py-0.5 text-xs font-semibold
- In Stock: bg-success/10 text-success
- Low Stock: bg-warning/10 text-warning
- Out of Stock: bg-error/10 text-error

**Filters (Storefront):**
- Sidebar filter panel on desktop, drawer on mobile
- Checkboxes for categories, price range slider
- "Apply Filters" button at bottom

**Empty States:**
- Center-aligned icon (size-16), heading, descriptive text
- Primary CTA button below

## Images
**Hero Section**: Yes - Use vibrant street market imagery showing vendors, fresh produce, bustling market scenes
- Placement: Landing page top, full-width, min-h-[500px]
- Overlay: Dark gradient overlay for text readability
- Content: Large heading "Empowering Street Vendors", subheading, dual CTAs (Register as Vendor / Browse Shops)

**Dashboard**: No hero - focus on functional UI
**Product Listings**: Product photos (user-uploaded), placeholder for missing images

## Responsive Breakpoints
- Mobile: Default (< 768px) - Stacked layouts, full-width cards
- Tablet: md (768px+) - 2-column grids, visible sidebar
- Desktop: lg (1024px+) - 3-column grids, expanded sidebar
- Wide: xl (1280px+) - 4-column product grids

## Interactions
**Minimal Animation** - Use only for:
- Page transitions: fade-in (200ms)
- Dropdown menus: slide down (150ms)
- Success notifications: slide in from top (300ms)
- No scroll animations, parallax, or decorative motion