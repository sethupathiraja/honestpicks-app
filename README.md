# Affiliate Site Starter (Next.js + MongoDB)

A working affiliate marketing site: public product/blog pages with Amazon &
Flipkart "Buy" buttons, click tracking, SEO basics (sitemap, robots, Product
structured data), and a password-protected admin panel to manage everything —
no need to touch code or the database directly.

## Stack
- Next.js 14 (App Router) — frontend + API routes in one app
- MongoDB Atlas (free tier works fine) via Mongoose
- Cookie-based admin session (JWT, single admin — no public signup)

## 1. Set up MongoDB Atlas
1. Create a free cluster at https://www.mongodb.com/cloud/atlas
2. Create a database user (username + password)
3. Network Access → allow access from anywhere (0.0.0.0/0) — fine for a small
   project, since the connection string itself is the real secret
4. Get your connection string: Database → Connect → Drivers → copy the URI

## 2. Generate your admin password hash
You need a bcrypt hash, not your plain password, in the env vars.

```bash
node -e "console.log(require('bcryptjs').hashSync('your-real-password', 10))"
```
(Run this after `npm install` so `bcryptjs` is available.)
Copy the output string for `ADMIN_PASSWORD_HASH`.

## 3. Local setup
```bash
npm install
cp .env.example .env.local
# edit .env.local: paste your MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD_HASH,
# and a random SESSION_SECRET (generate with: openssl rand -base64 32)
npm run dev
```
Visit http://localhost:3000 for the public site, and
http://localhost:3000/admin/login to log in.

## 4. Add your first product
Log in to /admin → Manage Products → fill in the form. At minimum you need:
name, image URL, and at least one of Amazon URL / Flipkart URL. Check
"Featured" to have it show on the homepage.

## 5. Deploy to Vercel
1. Push this project to a GitHub repo
2. Go to https://vercel.com → New Project → import the repo
3. In the project's Environment Variables settings, add the same variables
   from `.env.local` (MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD_HASH,
   SESSION_SECRET, and NEXT_PUBLIC_SITE_URL set to your real domain)
4. Deploy — Vercel auto-detects Next.js, no config needed

## How the affiliate link tracking works
Every "Buy on Amazon/Flipkart" button points to `/go/<productId>?to=amazon`
(or `flipkart`) instead of the real URL directly. That route logs a Click
record in MongoDB (product, destination, referring page) then redirects to
the real affiliate URL. Your dashboard at `/admin` shows the total click
count — for deeper analytics (clicks per product over time), query the
`Click` collection directly in Atlas, or ask me to add a breakdown view.

## Before you go live — Amazon/Flipkart program requirements
Both programs require a Privacy Policy and an Affiliate Disclosure on your
site (already scaffolded at `/privacy` and `/disclosure` — replace the
placeholder text with a real privacy policy before publishing). Amazon
Associates also requires 3 qualifying sales within 180 days of approval or
the account gets deactivated, so get a handful of products + content live
before applying.

## Project structure
```
app/
  page.js               → homepage (featured products + latest guides)
  products/              → public product listing + detail pages
  blog/                   → public guide/review listing + detail pages
  go/[id]/route.js       → affiliate redirect + click tracking
  admin/                  → password-protected admin UI
  api/admin/              → CRUD API routes used by the admin UI
  sitemap.js, robots.js   → SEO
lib/
  db.js                   → MongoDB connection (cached for serverless)
  auth.js                 → admin session JWT helpers
models/
  Product.js, Post.js, Click.js
middleware.js             → protects /admin and /api/admin routes
```

## Natural next steps
- Amazon Product Advertising API integration to auto-pull live price/rating
  instead of entering them manually
- A per-product click analytics view in the admin dashboard
- Image upload (Cloudinary) instead of pasting image URLs
- A WYSIWYG editor for guide content instead of raw HTML
