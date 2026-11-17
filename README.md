# Terviq Technologies Website

Marketing site for Terviq Technologies, a software development agency.
Built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, shadcn/ui-style components and Lucide icons.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Where to edit content

| What | File |
| --- | --- |
| Company name, URL, email, regions, socials | `src/lib/site.ts` |
| Services (incl. AI), tech stack | `src/lib/content/services.ts` |
| Case studies (`published` flag per project) | `src/lib/content/projects.ts` |
| Why Terviq, process, values, engagement models, FAQ | `src/lib/content/company.ts` |
| Privacy policy (have it reviewed before launch) | `src/app/privacy/page.tsx` |

## Structure

```
src/
  app/                 routes: /, /services, /work, /work/[slug], /about, /contact, /privacy
    actions/contact.ts server action: validation, honeypot, Resend delivery
    sitemap.ts, robots.ts, opengraph-image.tsx, icon.svg
  components/
    ui/                shadcn-style primitives (button, badge, card, form controls)
    layout/            header, footer, logo, container
    sections/          reusable page sections
  lib/                 site config, content, zod schema, utils
```

## Deploying to Vercel

1. Push to GitHub and import the repo in Vercel.
2. Add the environment variables from `.env.example`.
3. Verify your sending domain in Resend so the contact form can deliver email.
