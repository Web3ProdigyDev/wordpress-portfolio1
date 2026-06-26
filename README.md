# Headless WordPress + Next.js Portfolio

Your Solana/fullstack dev portfolio. WordPress manages content, Next.js renders it.

## Stack

| Layer | Tech | Why |
|---|---|---|
| CMS | WordPress + WPGraphQL | Write blog posts, manage projects via GUI |
| Frontend | Next.js 14 (App Router) | React, SSG/ISR, fast |
| Styling | Tailwind CSS | Utility-first, fast to build |
| Data | GraphQL | Typed, efficient WP queries |
| Deploy | Vercel (frontend) + any WP host | Separate concerns |

---

## Part 1: WordPress Setup (20 min)

### Option A — LocalWP (recommended for dev, free)
1. Download [LocalWP](https://localwp.com/) and install it
2. Click **+** → Create new site → name it `portfolio`
3. Your local WP runs at `http://portfolio.local`
4. Open **WP Admin** → `http://portfolio.local/wp-admin`

### Option B — Hosted WordPress
- Use [Hostinger](https://hostinger.com) ($3/mo) or [SiteGround](https://siteground.com)
- They have 1-click WordPress install
- Your WP admin: `https://yourdomain.com/wp-admin`

---

### Install WPGraphQL Plugin (the key piece)

This is what turns WordPress into a GraphQL API.

1. WP Admin → **Plugins → Add New**
2. Search `WPGraphQL` → Install → Activate
3. Go to **GraphQL → Settings** — your endpoint is now live:
   - Local: `http://portfolio.local/graphql`
   - Hosted: `https://yourdomain.com/graphql`
4. Test it at **GraphQL → GraphiQL IDE** (built-in API explorer)

---

### Register Custom Post Type: Projects

WordPress has Posts and Pages by default. We want a "Projects" type.

1. WP Admin → **Plugins → Add New** → search `CPT UI` → Install → Activate
2. **CPT UI → Add/Edit Post Types**
3. Post Type Slug: `project`, Plural: `Projects`, Singular: `Project`
4. Under **Show in GraphQL**: YES, GraphQL Single Name: `project`, Plural: `projects`
5. Save

Now install **Advanced Custom Fields (ACF)** for project metadata:
1. **Plugins → Add New** → search `Advanced Custom Fields` → Install → Activate
2. Also install **WPGraphQL for ACF** plugin (connects ACF to GraphQL)
3. **Custom Fields → Add New** → name it `Project Meta`
4. Add fields:
   - `github_url` (URL field)
   - `live_url` (URL field)  
   - `tech_stack` (Text field)
   - `is_solana` (True/False field)
5. Set Location: **Post Type is equal to Project**
6. Under **GraphQL**: enable "Show in GraphQL", field name: `projectMeta`

---

## Part 2: Next.js Setup (5 min)

```bash
# Clone / use this project
cd headless-wp-portfolio

# Install deps
npm install

# Set up env
cp .env.example .env.local
# Edit .env.local: set NEXT_PUBLIC_WP_GRAPHQL_URL to your WP GraphQL endpoint

# Run dev server
npm run dev
```

Open `http://localhost:3000` — it runs with mock data until WP is connected.

Once WP is set up, your env var switches it to live data:
```
NEXT_PUBLIC_WP_GRAPHQL_URL=http://portfolio.local/graphql
```

---

## Part 3: Creating Content in WordPress

### Writing a Blog Post
1. WP Admin → **Posts → Add New**
2. Write in the block editor (Gutenberg — it's React-based, you'll recognize it)
3. Add categories (Solana, Web Dev, etc.)
4. **Publish** — it instantly appears on your Next.js site

### Adding a Project
1. WP Admin → **Projects → Add New**
2. Title: project name
3. Content: description
4. Scroll down → fill in **Project Meta** (GitHub URL, tech stack, etc.)
5. **Publish**

---

## Part 4: Deploy

### Deploy WordPress
- LocalWP: **Connect → Deploy to WP Engine** (or export and upload to any host)
- Or just keep WP on Hostinger/SiteGround from the start

### Deploy Next.js to Vercel (free)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set env var in Vercel dashboard:
# NEXT_PUBLIC_WP_GRAPHQL_URL = https://your-wp-domain.com/graphql
```

### Set up auto-rebuild on publish (optional but cool)
1. Vercel Dashboard → **Settings → Git → Deploy Hooks** → Create hook → copy URL
2. WP Admin → **Plugins → Add New** → install `WP Webhooks`
3. **WP Webhooks → Settings** → add your Vercel hook URL
4. Trigger: `post_published` — now every WP publish triggers a Vercel redeploy!

---

## What You're Learning

| Concept | Where it shows up |
|---|---|
| WordPress as headless CMS | `src/lib/wordpress.ts` — all WP queries |
| GraphQL queries | `getAllPosts()`, `getPostBySlug()` etc. |
| Next.js App Router | `src/app/` directory structure |
| Static Site Generation | `export const revalidate = 3600` |
| Dynamic routes | `app/blog/[slug]/page.tsx` |
| ISR (Incremental Static Regen) | Revalidate pages without full rebuild |
| React Server Components | All page.tsx files are server components |
| Client components | `Hero.tsx`, `Nav.tsx` — need browser APIs |

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, nav, fonts
│   ├── page.tsx            # Homepage (fetches WP data)
│   ├── blog/
│   │   ├── page.tsx        # Blog listing
│   │   └── [slug]/
│   │       └── page.tsx    # Single post (dynamic route)
│   └── globals.css         # WP content styles + Tailwind
├── components/
│   ├── Nav.tsx             # Site navigation
│   ├── Hero.tsx            # Homepage hero (client component)
│   ├── ProjectCard.tsx     # Project card
│   └── BlogCard.tsx        # Blog post card
└── lib/
    └── wordpress.ts        # All WP GraphQL queries + types
```

---

## Next Steps to Make It Yours

- [ ] Replace mock data with your real projects in WordPress
- [ ] Update name/email/github in Hero.tsx and Nav.tsx
- [ ] Add a `/projects` page (same pattern as `/blog`)
- [ ] Add a contact form (WPForms plugin → submits to WP)
- [ ] Add Solana wallet connect to show a live demo on the homepage
- [ ] Set up the Vercel + WP webhook for instant publishes
# wordpress-portfolio1
