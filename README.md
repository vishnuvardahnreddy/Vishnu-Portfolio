# Vishnu Vardhan Reddy: portfolio

Portfolio for an aeronautical engineering student: a compact, structured home page with a page for each project at `/work/<slug>`. The line figures (`lib/surfaces.ts`) respond to scrolling and the mouse.

Built with Next.js (App Router) and Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

Set `NEXT_PUBLIC_SITE_URL` to the public address before building for production. Canonical links, the sitemap and share images use it. On Vercel it can be left out: the production domain is used.

Contact details are in `data/profile.ts`, projects in `data/projects.ts`, and the rest of the text in `app/page.tsx`. The resume is `public/Vishnu_Vardhan_Reddy_Resume.pdf`.

`_backup/` holds the source of all five earlier designs (`/v1` to `/v5`). It is not built, linted or served.

Checks: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

## Developer

```
Developer: Neel Sapariya
GitHub:    github.com/sapariyaneel
Twitter/X: @sapariyaneel_
LinkedIn:  linkedin.com/in/neelsapariya
Portfolio: https://neelsapariya.in
```
