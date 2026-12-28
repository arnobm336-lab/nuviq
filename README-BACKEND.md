# NUVIQ Backend / Auth / Dashboard

## What is implemented now (works with zero env, demo mode)
- Email+password signup/login/logout, scrypt password hashing (node crypto),
  httpOnly + Secure (production) + SameSite=Lax cookie sessions, generic
  "Invalid email or password" errors, in-memory rate-limit lockout (5 fails → 15 min).
- Forgot/reset/verify pages + APIs (hashed single-use tokens, 1h expiry).
  Without RESEND_API_KEY the token is returned in the API response for demo testing only.
- Google/Facebook OAuth start routes (existing `/api/auth/[provider]`).
- Navbar: Login button when logged out; round avatar/initial + dropdown
  (name/email, every dashboard route from `lib/dashboard-routes.ts`, Sign out) when logged in.
- Protected `/dashboard` (redirects to /login when logged out): sidebar with collapse,
  Cmd/Ctrl+K command palette, General + Quick links, topbar search/live clock/
  "Hope your day is going well"/bell/avatar+name, Home greeting + 2 cards,
  Calls/Careers/Documents/Quotations empty states, Profile (name, avatar upload
  jpg/png/webp ≤2MB, remove avatar, change password, delete account).
- APIs: `/api/auth/{signup,login,logout,me,forgot,reset,verify}`,
  `/api/profile` (PATCH/POST avatar/DELETE), `/api/videos` (Vimeo oEmbed, cached
  revalidate 86400), `/api/dashboard/{calls,careers,documents,quotations}`.
- Hand-rolled validation (Zod-shaped checks) to avoid new dependencies offline.

## Demo-mode limits (clearly noted)
Users/sessions/data live in an in-memory store (`lib/auth.ts`) — they reset on
server restart and do not scale across instances. Avatar uploads are stored as
data URLs in memory. This lets the site build and run with no env/DB.

## Production setup
1. Create Postgres (Neon/Supabase). Set `DATABASE_URL` (pooled) + `DIRECT_URL` (direct).
2. `npm i prisma @prisma/client zod @upstash/ratelimit @upstash/redis resend @vercel/blob`
   then `npx prisma migrate dev` using `prisma/schema.prisma`.
3. Swap the in-memory functions in `lib/auth.ts` for Prisma queries; move rate
   limiting to Upstash; send verify/reset mail via Resend; store avatars/documents
   in Vercel Blob (never server disk). Optionally adopt Auth.js (NextAuth v5)
   Credentials + Google providers on the same schema (Account/Session models included).
4. Admin RBAC: `User.role = ADMIN` gates video/image/role/call/quotation management;
   normal users only query rows with their own `userId` (already enforced in demo APIs).

## Env vars
DATABASE_URL, DIRECT_URL, AUTH_SECRET, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET,
FACEBOOK_CLIENT_ID, FACEBOOK_CLIENT_SECRET, RESEND_API_KEY,
UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, BLOB_READ_WRITE_TOKEN,
NEXT_PUBLIC_DISCORD_URL, NEXT_PUBLIC_WHATSAPP_URL

## Note on Express
No long-lived Express server: backend is Next.js Route Handlers on the Node.js
runtime (serverless-friendly on Vercel). A separate Express service is only worth
it later for websockets/queues; it would sit behind the same Postgres + JWT/session
verification and is intentionally not included.
