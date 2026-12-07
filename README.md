# My-portfolio

Personal portfolio website for **Fahim Shariar** — AI product builder focused on accessibility and healthcare technology, creator of **Transify Care**.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Motion (`motion/react`)**, **Lenis** smooth scrolling, and a tactile single-material neumorphic design system in cool alabaster, deep midnight navy, and brushed brass.

## Features

- **Photo-led tactile hero**: Arched neumorphic portrait frame (`next/image` with `priority` and blurred placeholder), orchestrated page-load reveal, skippable first-visit stage loader, and desktop pointer parallax.
- **Light & dark themes**: CSS custom properties respecting `prefers-color-scheme: dark` with a persistent tactile switch stored safely in `localStorage`.
- **Live GitHub ISR integration**: Fetches public repositories from `https://api.github.com/users/Fahim-maxxxx/repos?per_page=100` cached for 24 hours (`revalidate: 86400`), with automatic static fallback in `src/content/profile.ts`.
- **Guided 3-step contact flow**: Posts to `/api/contact` via **Resend** when `RESEND_API_KEY` is configured, and falls back gracefully to a prefilled `mailto:` link when omitted.
- **Accessible & SEO-ready**: Semantic landmarks, keyboard focus rings, `prefers-reduced-motion` support, Open Graph & Twitter portrait cards, `Person` JSON-LD, `sitemap.xml`, and `robots.txt`.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production build & lint verification

```bash
npm run lint
npm run build
npm run start
```

## Optional environment variables

Create `.env.local` if you want direct email delivery through Resend and a canonical production URL:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
RESEND_API_KEY=re_xxxxxxxxx
RESEND_FROM_EMAIL="Portfolio <onboarding@resend.dev>"
RESEND_TO_EMAIL=fahimshariar557@gmail.com
```

If `RESEND_API_KEY` is omitted, the site still deploys cleanly with zero configuration and provides a friendly one-click `mailto:` fallback.

## Updating profile fields & optional CV

- Edit `src/content/profile.ts` and search for `TODO(fahim)` to confirm or fill in LinkedIn-specific details (exact university degree/dates, formal roles, certificates, awards, and preferred public email).
- To enable a **Download CV** button in the hero, drop your resume at `public/assets/cv.pdf` and set `hasCvPdf: true` in `src/content/profile.ts`.

## Deploy to Vercel (zero config)

1. Push this repository to GitHub (`https://github.com/Fahim-maxxxx/My-portfolio`).
2. Import the repository at `https://vercel.com/new` (Vercel automatically detects Next.js 15 with zero configuration), or run:

```bash
npx vercel --prod
```
