# Setup Guide — Kayuri CogSci AI

## 1. Install Node.js

Download from https://nodejs.org (LTS version) or run:
```bash
brew install node
```

## 2. Install dependencies

```bash
cd kayuri-cogsci-ai
npm install
```

Also install the typography plugin:
```bash
npm install @tailwindcss/typography
```

## 3. Set up Supabase (free)

1. Go to https://supabase.com and create a free account
2. Create a new project
3. Go to **SQL Editor** → paste the contents of `supabase-schema.sql` → run it
4. Go to **Project Settings → API** and copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY` (keep this secret!)

## 4. Set up Resend (free for sending emails)

1. Go to https://resend.com and create a free account
2. Create an API key → `RESEND_API_KEY`
3. Eventually verify your domain (kayuricogsci.ai or whatever you choose)

## 5. Create your .env.local file

Copy the example file and fill in your values:
```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...
RESEND_API_KEY=re_...
ADMIN_PASSWORD=choose_something_strong_here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## 6. Run locally

```bash
npm run dev
```

Open http://localhost:3000

## 7. Write your first blog post

Create a new file in `src/content/posts/` named `your-post-slug.md`:

```markdown
---
title: "Your Post Title"
date: "2024-03-25T00:00:00Z"
topic: "cognitive-science"
excerpt: "One sentence that hooks the reader."
---

Your essay content here in Markdown.
```

**Available topics:**
- `cognitive-science`
- `artificial-intelligence`
- `behavioral-economics`
- `neuroscience`
- `philosophy-of-mind`
- `other`

## 8. Deploy to Vercel (free)

1. Push your project to GitHub (don't commit `.env.local`)
2. Go to https://vercel.com → import your GitHub repo
3. Add all the environment variables from `.env.local` in Vercel's dashboard
4. Change `NEXT_PUBLIC_SITE_URL` to your real domain
5. Deploy — Vercel auto-deploys on every push

## 9. Admin panel

Go to `/admin` on your site. Enter your `ADMIN_PASSWORD` to:
- **Approve or delete comments**
- **View all subscribers**
- **Send email notifications** when you publish a new post

## Workflow for publishing

1. Write your `.md` file in `src/content/posts/`
2. Push to GitHub → Vercel auto-deploys
3. Go to `/admin` → Notify tab → send the email to subscribers
