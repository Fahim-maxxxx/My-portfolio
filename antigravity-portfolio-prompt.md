# Antigravity prompt: Fahim Shariar portfolio

Paste everything below the line into Antigravity (Agent Manager, Planning mode). Before you run it, put the portrait at `public/assets/fahim.jpg` in an empty project folder.

---

## 0. Reference design file

The approved visual design is in `design/portfolio.html` (a single self-contained page that already embeds the portrait). Open it in the browser agent first and treat it as the visual source of truth: match its colours, shadows, spacing, type, layout and motion. Rebuild it as the Next.js app below; do not ship the HTML file itself. Where this prompt and the file disagree on a visual detail, the file wins; where they disagree on data or structure, this prompt wins.

## 1. Role and goal

You are a senior product designer and front-end engineer. Build a premium, production-ready personal portfolio website for **Fahim Shariar**, an AI product builder focused on accessibility and healthcare technology. It must look like it was designed by a studio, not generated. It is photo-led, tactile (soft neumorphic surfaces), and animated with restraint.

Work in this order: (1) collect and verify the profile data, (2) write a short design plan, (3) build, (4) verify in the browser, (5) fix, then report.

## 2. Step 0: collect the real profile data first

Use the browser agent to read these sources and fill `src/content/profile.ts`:

- LinkedIn: https://www.linkedin.com/in/fahim-shariar-6676b6381/
- GitHub: https://github.com/Fahim-maxxxx

Extract: headline, About text, experience, education, certificates and awards, skills, languages, publications or volunteering, and for GitHub the pinned repos, top languages, and each repo's description, topics and live link.

Rules:
- Use only facts you actually read. Never invent employers, dates, degrees, metrics or skills.
- If LinkedIn shows a login wall, use whatever the public view shows and mark every missing field with `// TODO(fahim): confirm`. List all TODOs in your final report so I can fill them in.
- At build time, fetch public GitHub data from `https://api.github.com/users/Fahim-maxxxx/repos?per_page=100` (no API key), cache it with ISR (`revalidate: 86400`), and fall back to the static list in `profile.ts` if the request fails. Show stars and primary language only when the numbers are real.
- Skills shown on the site must come from: LinkedIn skills, GitHub languages and topics, and the project facts below. Group them into Build, Design and Communicate.

### Facts I have already confirmed (use as-is)

- Name: Fahim Shariar.
- Current main project: **Transify Care**, a healthcare expansion of Transify 2.0. It recognizes sign-language gestures, recognizes UEB Grade 1 Braille, and converts speech to text and text to speech.
- Transify Care is entered in the **AI Builders Congress**, challenge "HealthSphere AI: CareAnywhere". I built a nine-slide, exactly 180-second pitch deck with narration and timing for it.
- Live site: https://transify20-production.up.railway.app
- Repo: https://github.com/Safin313-REBORN/Transify_2.0
- I redesigned the Transify 2.0 app page by page in Figma (modern look, motion, responsive).
- Transify brand violet is `#8338EC`. Use it only inside the Transify project card as a small brand detail, never as the site accent.

## 3. Stack

- Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Motion (`motion/react`), Lenis for smooth scrolling.
- `next/image` for all images, `next/font` for fonts, no UI kit.
- Contact form posts to a Route Handler that sends mail through Resend (env var `RESEND_API_KEY`); if the key is missing, show a friendly message and a mailto fallback.
- Deployable to Vercel with zero config. Add a README with run and deploy steps.

## 4. Design system

### Direction
Quiet luxury with a tactile feel. Deep navy and brass, soft raised and pressed surfaces, generous space, one memorable hero moment. The portrait carries the page.

### Colour tokens (CSS variables on `:root`, dark values under `prefers-color-scheme: dark` and `[data-theme="dark"]`)

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#E3E8EF` | `#141D2B` |
| `--hi` (highlight shadow) | `#FBFDFF` | `#1E293B` |
| `--lo` (dark shadow) | `#BCC5D3` | `#0A1019` |
| `--tx` | `#0E1A2B` | `#EEF2F8` |
| `--mu` (muted text) | `#4C5A70` | `#9AA7BB` |
| `--acT` (accent text) | `#7A561A` | `#DBB676` |
| `--g1` / `--g2` (brass gradient) | `#D5AE68` / `#A47A32` | same |
| `--navy` | `#16293F` | same |

All text must pass WCAG AA against its surface.

### Neumorphism rules (this is what makes it feel premium or cheap)
- Raised: `box-shadow: 10px 10px 22px var(--lo), -10px -10px 22px var(--hi)`; small raised: 5px / 12px.
- Pressed: `inset 5px 5px 11px var(--lo), inset -5px -5px 11px var(--hi)`.
- Surfaces always use the exact page `--bg` so shadows read as one material. Never put a raised element on a different background colour.
- Use pressed style for tracks, chips, inputs and the active nav item. Use raised for cards and buttons. Buttons switch to pressed on `:active`.
- Radii by hierarchy: pill (nav, buttons, chips) 999px, cards 30px, large frames 36 to 44px, the hero frame is an arch (`999px 999px 44px 44px`). Do not use one radius for everything.
- Primary button: brass gradient with near-black text `#1C1405`. Secondary: raised surface.

### Typography
- Display: **Bricolage Grotesque** 800, tight tracking (`-0.025em`), line-height 1.05.
- Body: **Figtree** 400/500/700, 17px, line-height 1.7, measure under 62 characters.
- Type scale: 84 / 48 / 30 / 24 / 20 / 17 / 14, fluid with `clamp()` at the top end.
- Sentence case everywhere.

### Anti-template rules (do not break)
- No tracked-out ALL-CAPS eyebrow labels above headings.
- No accenting a single word of a headline with a colour or italic.
- No numbered markers (01, 02, 03) unless the content is truly a sequence.
- No monospace "data label" chips, no middle-dot meta strings, no arrows appended to button text.
- No gradient blobs, glassmorphism cards, or identical rounded cards with the same shadow.
- No emoji as icons. Use a consistent line-icon set (Lucide) at 1.5px stroke.
- Spend boldness in one place: the hero portrait. Keep everything else disciplined.

## 5. Photo

Source: `public/assets/fahim.jpg` (portrait, about 3:4, subject in navy suit seated, face at roughly 25 to 30 percent from the top).
- Export an optimised 1200px-wide version and a small blurred placeholder; serve through `next/image` with `placeholder="blur"`.
- Hero: arch frame, `object-position: 50% 18%`.
- Avatar (nav) and About crop: zoom on the face, `object-position: 57% 20%`, scale about 2.3.
- Contact: faded, masked right-side background at 22% opacity.
- Always give meaningful `alt` text.

## 6. Pages and sections

Single page with smooth anchors and a sticky pill nav (avatar, name, links, theme switch).

1. **Hero** (full viewport). Left: three-line headline "I build AI that / helps people / be understood." then a two-sentence intro and two buttons (See my work, Say hello). Right: the arched portrait in a raised frame with the photo in a pressed inner well, plus two floating badge cards (Transify Care, AI Builders Congress entry) and an availability badge.
2. **Skills ticker**: a pressed trough with a slow, seamless marquee of the top skills.
3. **About**: portrait crop card on the left, About text from LinkedIn on the right, and three stat cards with count-up numbers (use real numbers only: for example repos, years, certificates).
4. **Skills**: three raised cards (Build, Design, Communicate), each with pressed chips from the verified data.
5. **Work**: Transify Care as a wide featured card (description, tags, live link, repo link, a short outcome line), then GitHub projects from the API as a grid. Each card has a title, one-line description, language, and links.
6. **Journey**: vertical pressed timeline with raised entry cards: experience, education, certificates, awards.
7. **Contact**: large raised panel with the faded portrait, social links (LinkedIn, GitHub), and the form (name, email, message) with inline validation and a success state.
8. Footer with copyright and back-to-top.

## 7. Motion spec

Use one easing family: `cubic-bezier(0.2, 0.8, 0.2, 1)` for entrances and `cubic-bezier(0.7, 0, 0.2, 1)` for the portrait reveal.

- **Page load (the only orchestrated sequence):** the arch portrait reveals bottom to top with a `clip-path` over 1.5s; the headline lines slide up out of masks at 0, 120, 240ms; intro and buttons fade at 600 and 750ms; badges fade in at 1.3s and 1.5s.
- **Pointer parallax on the hero:** the arch tilts up to 12 degrees (rotateY) and 10 degrees (rotateX); badges drift in opposite directions. Desktop only; disable on touch.
- **Scroll:** sections fade and rise 26px once, then stay. Count-up numbers run once. Active nav pill follows the section in view. Subtle parallax on the About portrait (max 24px).
- **Interaction only:** buttons lift 2px on hover and press inward on click; cards lift 6px with a deeper shadow; chips and links change colour. No hover animation on every element.
- Marquee: 38s linear loop, pause on hover.
- `prefers-reduced-motion`: remove all of the above except opacity changes and show content immediately.
- Keep animations on `transform` and `opacity`; no layout-shifting animation.

## 7b. Signature interactions (original to this site)

Use these patterns on top of the design above. Write all copy yourself from Fahim's real data; never reuse text from any other portfolio.

- **Intro loader (first visit only, about 1.8s, skippable):** a raised arch outline draws itself, the portrait fills it from the bottom, and a counter runs 0 to 100 beside it with the line "Setting the stage". Then the arch becomes the hero frame (shared-element transition with `layoutId`). Skip it on repeat visits and under reduced motion.
- **Clock and status strip:** a small pressed pill in the nav showing the visitor's local time and Fahim's time (read the zone from `profile.ts`, field `timezone`, mark `TODO(fahim)` if unset), plus an availability dot. Update every minute.
- **One chapter per skill:** instead of one long Skills block, give each area (Build, Design, Communicate) a full-height chapter with a large pressed title, two or three real projects or proof points, and a horizontal rail of cards the visitor drags or scrolls. A slim progress indicator in the nav shows which chapter is active.
- **Story timeline:** pin the Journey section; as the visitor scrolls, the active entry grows into a raised card while earlier entries compress into small pressed markers, and a counter shows how many entries remain. Entries come only from verified LinkedIn data.
- **Guided contact:** a three-step raised stepper. Step 1 asks "What do you need?" with pressed option chips (for example AI project, Web or app build, Collaboration, Just saying hello). Step 2 asks name and email. Step 3 asks for the message. On send, show a success card that confirms the reply time Fahim sets in `profile.ts`, and fall back to a prefilled `mailto:` if the API route is unavailable.

All of this must stay inside the motion spec and reduced-motion rules in section 7.

## 8. Quality bar

- Responsive at 390, 768, 1024 and 1440px. At mobile the portrait appears first, nav links collapse into a pill menu with a pressed active state.
- Visible keyboard focus on every control, semantic landmarks, one `h1`, skip link.
- Lighthouse: Performance, Accessibility, Best Practices and SEO all 95 or higher on mobile.
- LCP image preloaded, no layout shift, fonts with `display: swap`.
- SEO: title, description, Open Graph and Twitter cards (use the portrait crop), canonical URL, `Person` JSON-LD with the LinkedIn and GitHub links, sitemap and robots.
- Light and dark themes with a neumorphic switch; remember the choice in `localStorage` inside try/catch.
- Add a "Download CV" button only if I provide `public/assets/cv.pdf`; otherwise omit it.

## 9. Project structure

```
src/
  app/ (layout.tsx, page.tsx, api/contact/route.ts, sitemap.ts, robots.ts)
  components/ (Nav, Hero, Ticker, About, Skills, Work, Journey, Contact, Footer, ThemeSwitch)
  content/profile.ts   // all copy and data, typed, with TODO markers
  lib/github.ts        // repo fetch + fallback
  styles/globals.css   // tokens and neumorphic utilities (.raised, .raised-s, .pressed)
public/assets/ (fahim.jpg)
```

## 10. Verification and deliverables

Before you finish:
1. Run the app, open it in the browser agent, and screenshot the hero, About, Work and Contact at 390px and 1440px in both themes. Fix any overflow, contrast or alignment problem you see.
2. Run `next build` and `next lint` with zero errors.
3. Record a short walkthrough of the load animation and scroll behaviour as an artifact.

Final report must include: what was pulled from LinkedIn, what was pulled from GitHub, every `TODO(fahim)` still open, the Lighthouse scores, and the exact commands to run and deploy.
