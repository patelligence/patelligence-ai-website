# Lovable prompt — Add a digital business card feature to the Patelligence AI website

Paste the prompt below into Lovable verbatim. It assumes the current
project uses React + Vite + TypeScript + Tailwind + shadcn/ui (Lovable's
default). If the project already has auth and a database wired up,
reuse them — don't introduce a second stack.

---

## Prompt

You are extending the existing **Patelligence AI** website. Keep the
current routing, navigation, theme tokens, typography and components
intact — anything you build must feel like it was always part of this
site. Add a new self-contained feature called **Cards** that lets a
visitor create, customize, preview, save and share a digital business
card (think Cardify, Linktree-meets-vCard).

### Routes to add

- `/cards` — public landing page for the feature
- `/cards/new` — card builder (live preview + form, no login required to start)
- `/cards/:slug` — public-facing card the user shares
- `/cards/:slug/qr` — printable QR + wallet links
- `/dashboard/cards` — signed-in user's saved cards (list · edit · delete · stats stubs)

Add a top-nav link **"Cards"** that points to `/cards`. If auth doesn't
exist yet, scaffold Supabase auth (email magic link + Google). If it
does, reuse it. Persist cards in a new `cards` table.

### Data model

```ts
type Card = {
  id: string;
  ownerId: string | null;        // null while still anonymous in builder
  slug: string;                   // unique, e.g. "alex-rivera"
  fullName: string;
  title: string;
  company?: string;
  tagline?: string;
  email?: string;
  phone?: string;
  website?: string;
  avatarUrl?: string;
  logoUrl?: string;
  socials: { platform: SocialPlatform; url: string }[];
  theme: "aurora" | "coral" | "tide" | "meadow" | "midnight" | "ivory";
  accent: string;                 // hex
  fontFamily: "inter" | "sora" | "space-grotesk" | "fraunces";
  cornerRadius: "sm" | "md" | "lg" | "xl";
  createdAt: string;
  updatedAt: string;
};

type SocialPlatform =
  | "linkedin" | "x" | "github" | "instagram"
  | "youtube" | "tiktok" | "dribbble" | "figma" | "website";
```

Add RLS so users can only read/write their own cards, but anyone can
GET a card by `slug` (the public view).

### /cards — landing page

- Gradient hero. Headline: **"Share who you are. In one tap."**
  Sub: "Beautiful digital business cards — designed by you, shareable
  anywhere. NFC, QR, link, Apple Wallet."
- Primary CTA → `/cards/new` ("Create your card — free")
- A horizontally scrolling carousel of four sample cards (one per
  preset: Aurora, Coral, Tide, Meadow) with a subtle 3D tilt on hover
- 3-up feature row: *Design in seconds · Share with a tap · Track views
  & saves*
- "How it works" 3-step section with illustrated numbers
- Footer CTA band repeating the primary CTA

### /cards/new — builder

Two-column layout on desktop, stacked on mobile.

**Left (sticky on desktop):** `<CardPreview>` — a 1.7:1 ratio card that
re-renders within 50 ms of any form change. Show front/back toggle and
a "Live preview" pill.

**Right:** Tabs in this order:
1. **Identity** — full name, title, company, tagline, email, phone,
   website, avatar upload, logo upload
2. **Socials** — repeatable rows: platform `<Select>` + URL input
3. **Style** — theme picker (6 gradient swatches), accent color picker
   (hex + presets), font picker, corner radius slider, dark/light card
   toggle
4. **Share** — auto-generated editable slug with availability check,
   QR preview, "Copy link" button, **Save card** primary button

Use `react-hook-form` + `zod`. Block save until name + slug are valid.
If the visitor isn't signed in when they click Save, prompt sign-in
and resume the save after.

### /cards/:slug — public card

- Full-bleed card hero using the chosen theme/accent
- Stacked actions: **Save to contacts** (downloads a .vcf generated
  from the card), **Share**, **Add to Apple Wallet** (stub the wallet
  flow with a toast), **Open QR**
- Socials grid with platform icons
- Subtle "Made with Patelligence · Create yours" link to `/cards`
- Generate Open Graph + Twitter Card meta from the card data so link
  previews look polished anywhere
- Bump a `views` count server-side on each page load (debounce per IP)

### /cards/:slug/qr

- Centered high-contrast QR (use `qrcode.react`) with the card's logo
  or a default "C" badge in the middle
- **Print** button — print stylesheet hides chrome and centers QR on
  page
- **Download PNG** and **Download SVG** buttons

### /dashboard/cards

- Protected route. Show a 3-column grid of cards rendered with
  `<CardPreview size="sm">`.
- Each card has a stat strip: views · saves · scans (mock data is fine
  for now; wire to a `card_events` table if trivial).
- Per-card actions: **Edit**, **Open public link**, **Delete** (with
  confirm dialog).
- "Create another card" CTA card at the end of the grid.

### Components to build (shadcn/ui where it fits)

- `<CardPreview card size="sm|md|lg" />` — the single source of truth
  for how a card renders; used in builder, dashboard grid, public page,
  carousels
- `<ThemePicker />`, `<AccentSwatches />`, `<FontPicker />`,
  `<RadiusSlider />`
- `<SocialRow />` (repeatable row with delete)
- `<CardActionsSheet />` — the share sheet on the public view
- `<QrCard />` — composes QR + center badge

### Visual direction

Match the existing Patelligence AI brand. If brand tokens are
undefined, use these defaults:

- Dark page surfaces: `#0A0B1A → #1E1B4B` gradient
- Brand gradient (hero, CTAs, default card theme "Aurora"):
  `#6366F1 → #8B5CF6 → #EC4899`
- Mint accent (success / "new"): `#34D399`
- Themes:
  - Aurora — indigo→violet→pink (the brand gradient)
  - Coral — `#FB7185 → #F472B6`
  - Tide — `#22D3EE → #3B82F6 → #10B981`
  - Meadow — `#84CC16 → #10B981`
  - Midnight — `#0F172A → #1E293B` with white type
  - Ivory — `#F8FAFC` surface, `#0A0B1A` type (light card)
- Type: Inter Display for headlines, Inter for body. Headlines tight
  letter-spacing (`-0.02em`), bold (700–800).
- Generous whitespace, `rounded-2xl` surfaces, soft layered shadows
  (`0 20px 40px -20px rgba(0,0,0,0.4)`), smooth Framer Motion
  transitions (200–280 ms ease-out).
- All interactive controls keyboard-accessible, AA contrast minimum,
  honor `prefers-reduced-motion`.

### Acceptance criteria

1. A new visitor can land on `/cards`, click **Create your card**,
   complete the builder, save, and end up on a working public
   `/cards/:slug` page whose QR code opens the same URL when scanned.
2. The same public page renders correctly at 360 px and 1440 px
   viewport widths.
3. Saving a card while signed out prompts auth, then completes the
   save without losing form state.
4. The main site navigation now includes a **Cards** link.
5. Existing pages and routes are unchanged — only additive changes
   (new routes, new components, new DB tables, new nav item).
6. Lighthouse: Performance ≥ 90, Accessibility ≥ 95, Best
   Practices ≥ 95 on the new pages.

### Out of scope (do not build)

- Pricing tiers / paywall
- Team or multi-tenant features
- NFC writing hardware integration
- Real-time analytics backend (stub dashboard stats with simple counts)
- Custom domains per card

### Build order

1. DB migration + Supabase client + auth wiring (if missing)
2. `<CardPreview>` and the theme/accent/font/radius primitives
3. `/cards` landing page
4. `/cards/new` builder
5. `/cards/:slug` public view + .vcf download + OG meta
6. `/cards/:slug/qr`
7. `/dashboard/cards`
8. Nav link, polish, Lighthouse pass

When you finish each step, commit with a clear message and move to the
next. Don't ask me for confirmation between steps — ship the whole
feature, then summarize what changed and any decisions you made.
