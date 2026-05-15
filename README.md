# Patelligence AI — Website

Production-quality marketing site and lightweight web app for **Patelligence AI**, an AI automation studio for small and medium-sized businesses.

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **shadcn/ui** primitives, **Framer Motion**, **React Hook Form**, and **Zod**.

---

## Features

- Premium dark, glass-morphic UI with electric-blue accents
- Hero with animated dashboard mockup
- Problem, services, industries, workflow examples, pricing, and about sections
- Free Workflow Audit intake form (Zod validation, accessible, ready for Supabase / HubSpot / Airtable / email)
- Embedded **Patelligence Assistant** chatbot widget with rule-based fallback
- API route at `/api/chat` ready for OpenAI (commented stub included)
- Fully responsive, smooth Framer Motion transitions
- SEO metadata, OG tags, accessible forms, skip-to-content link

---

## Tech Stack

| Area               | Choice                                  |
| ------------------ | --------------------------------------- |
| Framework          | Next.js 14 (App Router)                 |
| Language           | TypeScript                              |
| Styling            | Tailwind CSS, custom design system      |
| UI primitives      | shadcn/ui patterns + Radix UI           |
| Animations         | Framer Motion                           |
| Icons              | lucide-react                            |
| Forms / validation | React Hook Form + Zod                   |
| Backend-ready      | Supabase env vars wired                 |
| AI-ready           | `OPENAI_API_KEY` placeholder in chat API |

---

## Getting Started

```bash
# 1. install
npm install

# 2. env
cp .env.example .env.local

# 3. dev
npm run dev
```

Open <http://localhost:3000>.

### Available scripts

```bash
npm run dev        # local dev
npm run build      # production build
npm run start      # serve production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
```

---

## Project Structure

```
app/
  api/
    chat/route.ts       # /api/chat — OpenAI-ready, rule-based fallback
  globals.css
  layout.tsx
  page.tsx              # composes all sections
components/
  ui/                   # button, card, input, textarea, label, select, section-heading
  navbar.tsx
  hero.tsx
  problem-section.tsx
  services.tsx
  industries.tsx
  workflow-examples.tsx
  pricing.tsx
  intake-form.tsx
  about.tsx
  cta-section.tsx
  footer.tsx
  chatbot.tsx
lib/
  utils.ts              # cn() class helper
  validations.ts        # Zod schemas (intake form)
  chatbot-rules.ts      # local rule-based replies
types/
  index.ts              # shared types
```

---

## Intake Form

`components/intake-form.tsx` validates with `lib/validations.ts` (Zod) and currently `console.log`s the submission. To wire up a real backend, replace the `onSubmit` handler with one of:

- **Supabase** — `supabase.from("audit_requests").insert(values)` (env vars already in `.env.example`)
- **HubSpot / Airtable** — POST from a server route to their API
- **Email automation** — POST to a `/api/lead` route that forwards via Resend / Postmark

The shape of `IntakeFormValues` is stable, so the swap is a one-liner.

---

## Chatbot

The chatbot lives in `components/chatbot.tsx` and posts to `app/api/chat/route.ts`.

By default it uses a small **rule-based responder** (`lib/chatbot-rules.ts`) so the assistant works out of the box.

To enable real AI replies:

1. Add `OPENAI_API_KEY` to `.env.local`.
2. Open `app/api/chat/route.ts`.
3. Uncomment the OpenAI block (clearly marked with comments).
4. Optionally `npm install openai` if you prefer the SDK over `fetch`.

The chatbot persists message history in `localStorage`, supports a typing indicator, has quick-suggestion chips, and is fully mobile-responsive.

---

## Design System

| Token            | Value                       |
| ---------------- | --------------------------- |
| Background       | `#050B18`                   |
| Secondary        | `#08111F`                   |
| Card             | `rgba(255,255,255,0.05)`    |
| Primary Blue     | `#2F80FF`                   |
| Electric Blue    | `#00C2FF`                   |
| Foreground       | `#F8FAFC`                   |
| Muted            | `#94A3B8`                   |
| Border           | `rgba(255,255,255,0.10)`    |

Helpers: `glass`, `glass-strong`, `grid-bg`, `gradient-text`, `brand-text`, `eyebrow`, `section`.

---

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial Patelligence AI website"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

---

## Deploy to Vercel

1. Push your repo to GitHub.
2. Go to <https://vercel.com/new> and **import** the repository.
3. Framework preset: **Next.js** (auto-detected).
4. Add environment variables (from `.env.example`) under **Project Settings → Environment Variables**:
   - `OPENAI_API_KEY` (optional)
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (optional)
   - `NEXT_PUBLIC_SITE_URL` (recommended)
5. Click **Deploy**.
6. Connect a custom domain later under **Project Settings → Domains**.

---

## License

Proprietary — © Patelligence AI.
