# Deploy NUVIQ (.com from Bangladesh)

Yes — Next.js + a .com domain works fine from Bangladesh.

## 1. Buy the .com domain
- Cloudflare Registrar, Porkbun, or Namecheap (pay by international card).
- A .com is usually about $10-15/year. Enable auto-renew.
- (.com.bd is different: registered through BTCL in Bangladesh with documents.)

## 2. Deploy the site on Vercel (made for Next.js)
Option A — GitHub (recommended):
1. Push this project to a GitHub repo.
2. vercel.com -> Add New Project -> import the repo.
3. Framework preset: Next.js (auto-detected). Deploy.
Every future git push redeploys automatically.

Option B — no GitHub:
  npm i -g vercel
  vercel --prod
(run inside this folder, follow the prompts)

## 3. Connect your domain
1. Vercel project -> Settings -> Domains -> add yourdomain.com and www.yourdomain.com
2. At your registrar's DNS settings, add what Vercel shows you, typically:
   - A record:     @    -> 76.76.21.21
   - CNAME record: www  -> cname.vercel-dns.com
   (Always copy the exact values Vercel gives you.)
3. Wait for DNS (minutes to a few hours). SSL/HTTPS is automatic and free.

## Notes
- Vercel Hobby is free for personal use; for a commercial agency site, Vercel Pro is the correct tier (about $20/month).
- Alternatives: Netlify, Cloudflare Pages (free, generous), or a VPS if you want full control.
- Before launch: real video links in lib/data.ts, real prices, real email, contact form backend (Formspree/Resend).

## 4. Set these in Vercel before/after first deploy
Project -> Settings -> Environment Variables (see .env.example):
- NEXT_PUBLIC_SITE_URL = https://yourdomain.com  (drives SEO links, sitemap.xml, robots.txt)
- NEXT_PUBLIC_CONTACT_EMAIL = hello@yourdomain.com
- NEXT_PUBLIC_FORM_ENDPOINT = your Formspree endpoint (optional; without it the
  contact form opens a pre-filled email to the address above, so briefs still arrive)
Then redeploy once so the values take effect.
