# Transporte FCRS — Project Conventions

## Tech Stack
- **Next.js 14+** (App Router, TypeScript strict)
- **Tailwind CSS 4** with design tokens
- **Prisma 6** (NOT 7) — PostgreSQL
- **Auth.js v5** (NextAuth) — Google + Resend providers
- **Stripe SDK v20** — API version `2026-02-25.clover`
- **TanStack Query** — server state management
- **shadcn/ui** — component library
- **Sonner** — toasts (NOT deprecated shadcn toast)
- **@dnd-kit** — drag and drop

## Key Rules

### Authentication
- Auth.js v5 env vars: `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `AUTH_RESEND_KEY`
- **Middleware MUST NOT import Auth.js** — stays under 1MB Vercel limit
- Check cookie `authjs.session-token` in middleware directly

### Stripe v20
- `current_period_end` removed from Subscription — use `invoice.period_end` via `latest_invoice`
- `invoice.subscription` → `invoice.parent.subscription_details.subscription`
- API version: `2026-02-25.clover`
- Stripe client uses lazy proxy pattern (avoids crash at build time)
- Upgrade during trial: checkout session does NOT set `trial_period_days`

### Design System
- `design-system/tokens.ts` is single source of truth for colors/spacing
- Run `npm run tokens` to regenerate CSS vars in `globals.css`
- **Never hardcode hex values** — always use Tailwind semantic tokens
  - `bg-primary`, `text-foreground`, `bg-accent`, etc.
- Colors: Primary `#0000FF`, Background `#FFFFFF`, Accent `#00FFFF`

### Prisma
- `db.ts` uses singleton pattern via `globalThis`
- Schema: `prisma/schema.prisma`
- Run `npm run db:generate` after schema changes
- Run `npm run db:push` to sync with DB

### Plan Limits
```
FREE:  1 mudança ativa, 15 itens, 3 cotações/mudança, sem filtros avançados
TRIAL: tudo ilimitado (14 dias)
PRO:   tudo ilimitado (R$ 29,90/mês)
```

## File Structure
```
app/
  (public)/      # Landing, login, pricing -- no auth required
  (auth)/        # Protected routes -- auth required
  api/           # API routes
components/
  canvas/        # CargoCanvas, ItemIcon, TruckSelector
  cotacoes/      # CotacaoCard, CotacaoFilters
  catalogo/      # ItemCatalog
  resumo/        # CargoSummary
  layout/        # Navbar, Sidebar, Footer
  paywall/       # PaywallGate, TrialBanner
  ui/            # shadcn/ui components
lib/
  auth.ts        # NextAuth config
  db.ts          # Prisma singleton
  stripe.ts      # Stripe lazy proxy
  email.ts       # Resend email helpers
  subscription.ts # Plan limits and helpers
  validations.ts # Zod schemas
hooks/           # TanStack Query hooks
types/           # TypeScript types + static data
design-system/   # tokens.ts, utils.ts, generate-css.ts
```

## Commands
```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run tokens       # Regenerate CSS vars from tokens.ts
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to DB
npm run db:studio    # Open Prisma Studio
npm run storybook    # Start Storybook
```

## Environment Variables
See `.env.example` for all required environment variables.
